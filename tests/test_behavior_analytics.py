"""Tests for web behavior insights analytics pipeline."""

import json
from pathlib import Path

import pandas as pd
import pytest

DATA_DIR = Path(__file__).parent.parent / "data"


@pytest.fixture
def users():
    return pd.read_csv(DATA_DIR / "users.csv")


@pytest.fixture
def sessions():
    return pd.read_csv(DATA_DIR / "sessions.csv")


@pytest.fixture
def cart_events():
    return pd.read_csv(DATA_DIR / "cart_events.csv")


@pytest.fixture
def analytics():
    with open(DATA_DIR / "behavior_analytics.json") as f:
        return json.load(f)


class TestDataGeneration:
    def test_user_count(self, users):
        assert len(users) == 10_000

    def test_session_count(self, sessions):
        assert len(sessions) == 150_000

    def test_user_types_valid(self, users):
        valid = {"browser", "researcher", "deal_hunter", "loyal_buyer", "impulse_buyer"}
        assert set(users["user_type"].unique()) == valid

    def test_session_users_exist(self, sessions, users):
        valid_ids = set(users["user_id"])
        session_ids = set(sessions["user_id"])
        assert session_ids.issubset(valid_ids)

    def test_cart_events_reference_valid_sessions(self, cart_events, sessions):
        valid = set(sessions["session_id"])
        cart_ids = set(cart_events["session_id"])
        assert cart_ids.issubset(valid)

    def test_engagement_score_bounded(self, sessions):
        assert (sessions["engagement_score"] >= 0).all()
        assert (sessions["engagement_score"] <= 1.1).all()

    def test_purchases_have_positive_cart_value(self, sessions):
        purchases = sessions[sessions["completed_purchase"]]
        assert (purchases["cart_value"] > 0).all()


class TestAnalytics:
    def test_cart_abandonment_rate_realistic(self, analytics):
        rate = analytics["cart_abandonment"]["overall"]["abandonment_rate"]
        assert 80 < rate < 99

    def test_clv_tiers_exist(self, analytics):
        tiers = {t["clv_tier"] for t in analytics["clv_segments"]["tier_summary"]}
        assert "High" in tiers
        assert "VIP" in tiers

    def test_user_type_behavior_covers_all_types(self, analytics):
        types = {u["user_type"] for u in analytics["user_type_behavior"]}
        expected = {"browser", "researcher", "deal_hunter", "loyal_buyer", "impulse_buyer"}
        assert types == expected

    def test_engagement_distribution_has_bins(self, analytics):
        assert len(analytics["engagement_distribution"]) > 5

    def test_monthly_trends_12_months(self, analytics):
        assert len(analytics["monthly_trends"]) == 12

    def test_summary_metrics_positive(self, analytics):
        s = analytics["summary"]
        assert s["total_users"] > 0
        assert s["total_sessions"] > 0
        assert s["total_revenue"] > 0

    def test_loyal_buyers_have_lowest_abandonment(self, analytics):
        by_type = analytics["cart_abandonment"]["by_user_type"]
        loyal = next(t for t in by_type if t["user_type"] == "loyal_buyer")
        browser = next(t for t in by_type if t["user_type"] == "browser")
        assert loyal["abandonment_rate"] < browser["abandonment_rate"]
