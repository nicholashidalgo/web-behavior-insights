"""
Web Behavior Analytics Engine.

Focused on ML-adjacent behavioral analytics:
- Cart abandonment analysis and prediction features
- Customer lifetime value estimation from behavioral signals
- Session clustering (behavioral archetypes)
- Page-level engagement scoring
- Personalization opportunity identification
"""

import json
import logging
from pathlib import Path

import pandas as pd
import numpy as np

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger(__name__)

DATA_DIR = Path(__file__).parent.parent / "data"


def load_data():
    logger.info("Loading data...")
    users = pd.read_csv(DATA_DIR / "users.csv")
    sessions = pd.read_csv(DATA_DIR / "sessions.csv")
    cart_events = pd.read_csv(DATA_DIR / "cart_events.csv")
    return {"users": users, "sessions": sessions, "cart_events": cart_events}


def compute_cart_abandonment(sessions: pd.DataFrame, cart_events: pd.DataFrame) -> dict:
    """Cart abandonment analysis with segmentation."""
    total_carts = cart_events.shape[0]
    abandoned = cart_events[cart_events["cart_abandoned"]].shape[0]
    completed = cart_events[cart_events["completed_purchase"]].shape[0]

    overall = {
        "total_carts": int(total_carts),
        "abandoned": int(abandoned),
        "completed": int(completed),
        "abandonment_rate": round(abandoned / total_carts * 100, 1) if total_carts > 0 else 0,
        "completion_rate": round(completed / total_carts * 100, 1) if total_carts > 0 else 0,
        "avg_abandoned_value": round(float(cart_events[cart_events["cart_abandoned"]]["cart_value"].mean()), 2),
        "avg_completed_value": round(float(cart_events[cart_events["completed_purchase"]]["cart_value"].mean()), 2),
    }

    # By device
    by_device = cart_events.groupby("device").agg(
        carts=("session_id", "count"),
        abandoned=("cart_abandoned", "sum"),
        completed=("completed_purchase", "sum"),
        avg_value=("cart_value", "mean"),
    ).reset_index()
    by_device["abandonment_rate"] = (by_device["abandoned"] / by_device["carts"] * 100).round(1)
    by_device["avg_value"] = by_device["avg_value"].round(2)

    # By referrer
    by_referrer = cart_events.groupby("referrer").agg(
        carts=("session_id", "count"),
        abandoned=("cart_abandoned", "sum"),
        completed=("completed_purchase", "sum"),
        avg_value=("cart_value", "mean"),
    ).reset_index()
    by_referrer["abandonment_rate"] = (by_referrer["abandoned"] / by_referrer["carts"] * 100).round(1)
    by_referrer["avg_value"] = by_referrer["avg_value"].round(2)
    by_referrer = by_referrer.sort_values("carts", ascending=False)

    # By user type
    by_type = cart_events.groupby("user_type").agg(
        carts=("session_id", "count"),
        abandoned=("cart_abandoned", "sum"),
        completed=("completed_purchase", "sum"),
        avg_value=("cart_value", "mean"),
    ).reset_index()
    by_type["abandonment_rate"] = (by_type["abandoned"] / by_type["carts"] * 100).round(1)
    by_type["completion_rate"] = (by_type["completed"] / by_type["carts"] * 100).round(1)
    by_type["avg_value"] = by_type["avg_value"].round(2)

    # Cart value distribution (abandoned vs completed)
    value_bins = [0, 25, 50, 100, 200, 500, float("inf")]
    value_labels = ["$0-25", "$25-50", "$50-100", "$100-200", "$200-500", "$500+"]
    cart_events = cart_events.copy()
    cart_events["value_bin"] = pd.cut(cart_events["cart_value"], bins=value_bins, labels=value_labels)
    by_value = cart_events.groupby("value_bin", observed=True).agg(
        carts=("session_id", "count"),
        abandoned=("cart_abandoned", "sum"),
    ).reset_index()
    by_value["abandonment_rate"] = (by_value["abandoned"] / by_value["carts"] * 100).round(1)
    by_value["value_bin"] = by_value["value_bin"].astype(str)

    return {
        "overall": overall,
        "by_device": by_device.to_dict(orient="records"),
        "by_referrer": by_referrer.to_dict(orient="records"),
        "by_user_type": by_type.to_dict(orient="records"),
        "by_cart_value": by_value.to_dict(orient="records"),
    }


def compute_clv_segments(users: pd.DataFrame, sessions: pd.DataFrame) -> dict:
    """Customer lifetime value estimation from behavioral signals."""
    user_sessions = sessions.groupby("user_id").agg(
        total_sessions=("session_id", "count"),
        total_purchases=("completed_purchase", "sum"),
        total_revenue=("cart_value", lambda x: x[sessions.loc[x.index, "completed_purchase"]].sum() if hasattr(x, "index") else 0),
        avg_pages=("pages_viewed", "mean"),
        avg_duration=("session_duration_seconds", "mean"),
        avg_engagement=("engagement_score", "mean"),
        cart_additions=("added_to_cart", "sum"),
        categories_avg=("categories_browsed", "mean"),
    ).reset_index()

    # Merge with user data
    merged = users.merge(user_sessions, on="user_id", how="left").fillna(0)
    # Compute actual session revenue per user
    purchase_sessions = sessions[sessions["completed_purchase"]].groupby("user_id")["cart_value"].sum().reset_index()
    purchase_sessions.columns = ["user_id", "session_revenue"]
    merged = merged.merge(purchase_sessions, on="user_id", how="left")
    merged["session_revenue"] = merged["session_revenue"].fillna(0)
    merged["total_revenue"] = merged["session_revenue"] + merged["historical_revenue"]

    # Simple CLV score based on behavioral signals
    # Normalize each feature 0-1, then weighted sum
    for col in ["total_sessions", "avg_pages", "avg_duration", "avg_engagement", "historical_orders", "historical_revenue"]:
        max_val = merged[col].max()
        if max_val > 0:
            merged[f"{col}_norm"] = merged[col] / max_val
        else:
            merged[f"{col}_norm"] = 0

    merged["clv_score"] = (
        merged["total_sessions_norm"] * 0.15
        + merged["avg_pages_norm"] * 0.10
        + merged["avg_duration_norm"] * 0.10
        + merged["avg_engagement_norm"] * 0.20
        + merged["historical_orders_norm"] * 0.25
        + merged["historical_revenue_norm"] * 0.20
    ).round(3)

    # Segment into tiers
    merged["clv_tier"] = pd.cut(
        merged["clv_score"],
        bins=[-0.01, 0.1, 0.25, 0.5, 1.01],
        labels=["Low", "Medium", "High", "VIP"],
    )

    tier_summary = merged.groupby("clv_tier", observed=True).agg(
        customers=("user_id", "count"),
        avg_sessions=("total_sessions", "mean"),
        avg_historical_orders=("historical_orders", "mean"),
        avg_historical_revenue=("historical_revenue", "mean"),
        avg_engagement=("avg_engagement", "mean"),
        avg_clv_score=("clv_score", "mean"),
    ).reset_index()
    tier_summary["clv_tier"] = tier_summary["clv_tier"].astype(str)
    for col in ["avg_sessions", "avg_historical_orders", "avg_historical_revenue", "avg_engagement", "avg_clv_score"]:
        tier_summary[col] = tier_summary[col].round(2)

    return {
        "tier_summary": tier_summary.to_dict(orient="records"),
        "score_distribution": {
            "mean": round(float(merged["clv_score"].mean()), 3),
            "median": round(float(merged["clv_score"].median()), 3),
            "std": round(float(merged["clv_score"].std()), 3),
            "p25": round(float(merged["clv_score"].quantile(0.25)), 3),
            "p75": round(float(merged["clv_score"].quantile(0.75)), 3),
        },
    }


def compute_user_type_behavior(sessions: pd.DataFrame) -> list[dict]:
    """Behavioral metrics by user type archetype."""
    metrics = sessions.groupby("user_type").agg(
        sessions=("session_id", "count"),
        unique_users=("user_id", "nunique"),
        avg_pages=("pages_viewed", "mean"),
        avg_duration=("session_duration_seconds", "mean"),
        bounce_rate=("is_bounce", "mean"),
        cart_rate=("added_to_cart", "mean"),
        purchase_rate=("completed_purchase", "mean"),
        avg_engagement=("engagement_score", "mean"),
        avg_categories=("categories_browsed", "mean"),
    ).reset_index()

    for col in ["avg_pages", "avg_categories", "avg_engagement"]:
        metrics[col] = metrics[col].round(2)
    metrics["avg_duration"] = metrics["avg_duration"].round(0).astype(int)
    metrics["bounce_rate"] = (metrics["bounce_rate"] * 100).round(1)
    metrics["cart_rate"] = (metrics["cart_rate"] * 100).round(1)
    metrics["purchase_rate"] = (metrics["purchase_rate"] * 100).round(2)

    return metrics.sort_values("sessions", ascending=False).to_dict(orient="records")


def compute_engagement_distribution(sessions: pd.DataFrame) -> dict:
    """Engagement score distribution and top/bottom page patterns."""
    bins = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.01]
    labels = ["0.0-0.1", "0.1-0.2", "0.2-0.3", "0.3-0.4", "0.4-0.5", "0.5-0.6", "0.6-0.7", "0.7-0.8", "0.8-0.9", "0.9-1.0"]
    sessions = sessions.copy()
    sessions["eng_bin"] = pd.cut(sessions["engagement_score"], bins=bins, labels=labels)
    dist = sessions.groupby("eng_bin", observed=True).agg(
        count=("session_id", "count"),
        purchase_rate=("completed_purchase", "mean"),
    ).reset_index()
    dist["eng_bin"] = dist["eng_bin"].astype(str)
    dist["purchase_rate"] = (dist["purchase_rate"] * 100).round(2)

    return dist.to_dict(orient="records")


def compute_monthly_trends(sessions: pd.DataFrame) -> list[dict]:
    monthly = sessions.groupby("session_month").agg(
        sessions=("session_id", "count"),
        unique_users=("user_id", "nunique"),
        purchases=("completed_purchase", "sum"),
        revenue=("cart_value", lambda x: x[sessions.loc[x.index, "completed_purchase"]].sum()),
        avg_engagement=("engagement_score", "mean"),
        bounce_rate=("is_bounce", "mean"),
        cart_rate=("added_to_cart", "mean"),
        abandonment_count=("cart_abandoned", "sum"),
    ).reset_index()

    monthly["conversion_rate"] = (monthly["purchases"] / monthly["sessions"] * 100).round(2)
    monthly["bounce_rate"] = (monthly["bounce_rate"] * 100).round(1)
    monthly["cart_rate"] = (monthly["cart_rate"] * 100).round(1)
    monthly["avg_engagement"] = monthly["avg_engagement"].round(3)
    monthly["revenue"] = monthly["revenue"].round(2)

    return monthly.sort_values("session_month").to_dict(orient="records")


def compute_referrer_performance(sessions: pd.DataFrame) -> list[dict]:
    metrics = sessions.groupby("referrer").agg(
        sessions=("session_id", "count"),
        avg_pages=("pages_viewed", "mean"),
        bounce_rate=("is_bounce", "mean"),
        cart_rate=("added_to_cart", "mean"),
        purchase_rate=("completed_purchase", "mean"),
        avg_engagement=("engagement_score", "mean"),
    ).reset_index()

    metrics["avg_pages"] = metrics["avg_pages"].round(1)
    metrics["bounce_rate"] = (metrics["bounce_rate"] * 100).round(1)
    metrics["cart_rate"] = (metrics["cart_rate"] * 100).round(1)
    metrics["purchase_rate"] = (metrics["purchase_rate"] * 100).round(2)
    metrics["avg_engagement"] = metrics["avg_engagement"].round(3)

    return metrics.sort_values("sessions", ascending=False).to_dict(orient="records")


def run_all_analytics() -> dict:
    data = load_data()
    s = data["sessions"]

    results = {
        "cart_abandonment": compute_cart_abandonment(s, data["cart_events"]),
        "clv_segments": compute_clv_segments(data["users"], s),
        "user_type_behavior": compute_user_type_behavior(s),
        "engagement_distribution": compute_engagement_distribution(s),
        "monthly_trends": compute_monthly_trends(s),
        "referrer_performance": compute_referrer_performance(s),
        "summary": {
            "total_users": int(data["users"].shape[0]),
            "total_sessions": int(s.shape[0]),
            "total_purchases": int(s["completed_purchase"].sum()),
            "total_revenue": round(float(s[s["completed_purchase"]]["cart_value"].sum()), 2),
            "overall_conversion_rate": round(float(s["completed_purchase"].mean() * 100), 2),
            "overall_bounce_rate": round(float(s["is_bounce"].mean() * 100), 1),
            "overall_cart_rate": round(float(s["added_to_cart"].mean() * 100), 1),
            "avg_engagement_score": round(float(s["engagement_score"].mean()), 3),
            "cart_abandonment_rate": round(
                float(data["cart_events"]["cart_abandoned"].mean() * 100), 1
            ),
        },
    }

    return results


def export_analytics_json(output_path=None):
    results = run_all_analytics()
    output = output_path or DATA_DIR / "behavior_analytics.json"
    with open(output, "w") as f:
        json.dump(results, f, indent=2, default=str)
    logger.info(f"Exported to {output}")
    return output


if __name__ == "__main__":
    export_analytics_json()
