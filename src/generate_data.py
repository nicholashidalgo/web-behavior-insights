"""
Generate e-commerce clickstream data for behavioral pattern mining.

Models a mid-market B2C e-commerce site with:
- Session-level clickstream sequences
- Cart abandonment signals
- Customer lifetime value indicators
- Behavioral clustering features
- Page-level engagement scoring

Designed for ML-adjacent analytics: session clustering,
cart abandonment prediction, CLV estimation, personalization scoring.
"""

import csv
import hashlib
import json
import logging
import random
import uuid
from datetime import datetime, timedelta
from pathlib import Path

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger(__name__)

OUTPUT_DIR = Path(__file__).parent.parent / "data"
SEED = 42
NUM_USERS = 10_000
NUM_SESSIONS = 150_000
DATE_START = datetime(2025, 1, 1)
DATE_END = datetime(2025, 12, 31)

CATEGORIES = [
    {"name": "Electronics", "pages": ["laptops", "phones", "tablets", "headphones", "cameras"], "avg_price": 450, "weight": 0.25},
    {"name": "Clothing", "pages": ["mens", "womens", "shoes", "accessories", "activewear"], "avg_price": 65, "weight": 0.22},
    {"name": "Home & Garden", "pages": ["furniture", "kitchen", "decor", "lighting", "outdoor"], "avg_price": 120, "weight": 0.18},
    {"name": "Sports", "pages": ["fitness", "outdoor_gear", "team_sports", "cycling", "yoga"], "avg_price": 85, "weight": 0.12},
    {"name": "Beauty", "pages": ["skincare", "makeup", "haircare", "fragrance", "wellness"], "avg_price": 42, "weight": 0.13},
    {"name": "Books & Media", "pages": ["fiction", "nonfiction", "audiobooks", "ebooks", "magazines"], "avg_price": 18, "weight": 0.10},
]

USER_TYPES = [
    {"type": "browser", "weight": 0.40, "purchase_prob": 0.02, "avg_sessions": 2, "avg_pages": 3},
    {"type": "researcher", "weight": 0.25, "purchase_prob": 0.08, "avg_sessions": 5, "avg_pages": 8},
    {"type": "deal_hunter", "weight": 0.15, "purchase_prob": 0.12, "avg_sessions": 4, "avg_pages": 6},
    {"type": "loyal_buyer", "weight": 0.12, "purchase_prob": 0.25, "avg_sessions": 8, "avg_pages": 5},
    {"type": "impulse_buyer", "weight": 0.08, "purchase_prob": 0.18, "avg_sessions": 3, "avg_pages": 4},
]

REFERRERS = [
    ("google_organic", 0.30), ("direct", 0.22), ("google_ads", 0.15),
    ("facebook", 0.08), ("instagram", 0.07), ("email", 0.06),
    ("bing", 0.04), ("affiliate", 0.04), ("tiktok", 0.02), ("pinterest", 0.02),
]

DEVICES = [("desktop", 0.45), ("mobile", 0.44), ("tablet", 0.11)]

SESSION_ACTIONS = ["page_view", "scroll", "click", "search", "filter", "sort", "compare", "add_to_wishlist", "share"]


def weighted_choice(choices):
    if isinstance(choices[0], dict):
        weights = [c["weight"] for c in choices]
        return random.choices(choices, weights=weights, k=1)[0]
    items, weights = zip(*choices)
    return random.choices(items, weights=weights, k=1)[0]


def generate_users(n):
    logger.info(f"Generating {n} users...")
    users = []
    for i in range(n):
        uid = hashlib.md5(f"web_user_{i}_{SEED}".encode()).hexdigest()[:14].upper()
        utype = weighted_choice(USER_TYPES)
        signup = DATE_START - timedelta(days=random.randint(0, 730))

        # CLV signals
        total_orders = max(0, int(random.gauss(utype["purchase_prob"] * 20, 3)))
        total_revenue = total_orders * random.uniform(30, 200) if total_orders > 0 else 0

        users.append({
            "user_id": uid,
            "user_type": utype["type"],
            "signup_date": signup.strftime("%Y-%m-%d"),
            "preferred_device": weighted_choice(DEVICES),
            "preferred_category": weighted_choice([(c["name"], c["weight"]) for c in CATEGORIES]),
            "email_subscriber": random.random() < 0.55,
            "historical_orders": total_orders,
            "historical_revenue": round(total_revenue, 2),
            "purchase_probability": utype["purchase_prob"],
            "avg_session_pages": utype["avg_pages"],
        })
    return users


def generate_sessions(users, n_sessions):
    logger.info(f"Generating {n_sessions} sessions...")
    sessions = []
    cart_events = []
    total_days = (DATE_END - DATE_START).days

    for _ in range(n_sessions):
        user = random.choice(users)
        session_date = DATE_START + timedelta(
            days=random.randint(0, total_days),
            hours=random.randint(6, 23),
            minutes=random.randint(0, 59),
        )
        session_id = str(uuid.uuid4())[:16]
        device = user["preferred_device"] if random.random() < 0.65 else weighted_choice(DEVICES)
        referrer = weighted_choice(REFERRERS)

        # Page count influenced by user type
        avg_pages = user["avg_session_pages"]
        num_pages = max(1, int(random.gauss(avg_pages, avg_pages * 0.4)))
        num_pages = min(num_pages, 20)

        # Build page sequence
        pages = []
        page_categories_seen = set()
        is_bounced = num_pages == 1 and random.random() < 0.30

        # Landing page
        if random.random() < 0.35:
            landing = "homepage"
            landing_cat = "navigation"
        elif random.random() < 0.3:
            cat = random.choice(CATEGORIES)
            landing = f"category/{cat['name'].lower().replace(' & ', '_')}"
            landing_cat = cat["name"]
        else:
            cat = random.choice(CATEGORIES)
            subpage = random.choice(cat["pages"])
            landing = f"product/{subpage}"
            landing_cat = cat["name"]

        pages.append({"path": landing, "category": landing_cat})
        page_categories_seen.add(landing_cat)

        for _ in range(num_pages - 1):
            # Prefer same category 40% of the time
            if random.random() < 0.4 and pages:
                prev_cat_name = pages[-1]["category"]
                cat = next((c for c in CATEGORIES if c["name"] == prev_cat_name), random.choice(CATEGORIES))
            else:
                cat = random.choice(CATEGORIES)

            page_type = random.choices(
                ["product", "category", "search_results", "cart", "checkout", "account"],
                weights=[0.40, 0.25, 0.10, 0.10, 0.05, 0.10],
                k=1,
            )[0]

            if page_type == "product":
                subpage = random.choice(cat["pages"])
                path = f"product/{subpage}"
            elif page_type == "category":
                path = f"category/{cat['name'].lower().replace(' & ', '_')}"
            elif page_type == "search_results":
                path = "search_results"
            elif page_type == "cart":
                path = "cart"
            elif page_type == "checkout":
                path = "checkout"
            else:
                path = random.choice(["account/orders", "account/wishlist", "account/settings"])

            pages.append({"path": path, "category": cat["name"]})
            page_categories_seen.add(cat["name"])

        # Session metrics
        total_time = sum(max(3, int(random.gauss(30, 15))) for _ in pages)
        if is_bounced:
            total_time = random.randint(2, 8)

        # Cart and purchase signals
        cart_pages = [p for p in pages if p["path"] == "cart"]
        checkout_pages = [p for p in pages if p["path"] == "checkout"]
        product_pages = [p for p in pages if p["path"].startswith("product/")]

        added_to_cart = len(cart_pages) > 0 or (len(product_pages) > 2 and random.random() < 0.25)
        started_checkout = len(checkout_pages) > 0

        # Cart abandonment
        cart_abandoned = False
        purchased = False
        cart_value = 0

        if added_to_cart:
            num_items = random.choices([1, 2, 3, 4], weights=[0.50, 0.30, 0.15, 0.05], k=1)[0]
            for _ in range(num_items):
                cat = random.choice(CATEGORIES)
                item_price = max(5, random.gauss(cat["avg_price"], cat["avg_price"] * 0.3))
                cart_value += item_price

            cart_value = round(cart_value, 2)

            if started_checkout:
                purchased = random.random() < user["purchase_probability"] * 2.5
                cart_abandoned = not purchased
            else:
                cart_abandoned = True

            cart_events.append({
                "session_id": session_id,
                "user_id": user["user_id"],
                "event_date": session_date.strftime("%Y-%m-%d"),
                "cart_value": cart_value,
                "items_in_cart": num_items,
                "added_to_cart": True,
                "started_checkout": started_checkout,
                "completed_purchase": purchased,
                "cart_abandoned": cart_abandoned,
                "device": device,
                "referrer": referrer,
                "user_type": user["user_type"],
                "pages_viewed": num_pages,
                "session_duration_seconds": total_time,
                "categories_browsed": len(page_categories_seen),
            })

        # Compute engagement score (composite metric)
        engagement_score = round(
            (min(num_pages, 10) / 10) * 0.3
            + (min(total_time, 300) / 300) * 0.25
            + (len(page_categories_seen) / 6) * 0.15
            + (1 if added_to_cart else 0) * 0.2
            + (1 if purchased else 0) * 0.1,
            3,
        )

        sessions.append({
            "session_id": session_id,
            "user_id": user["user_id"],
            "session_date": session_date.strftime("%Y-%m-%d"),
            "session_month": session_date.strftime("%Y-%m"),
            "device": device,
            "referrer": referrer,
            "landing_page": pages[0]["path"],
            "pages_viewed": num_pages,
            "session_duration_seconds": total_time,
            "is_bounce": is_bounced,
            "categories_browsed": len(page_categories_seen),
            "product_views": len(product_pages),
            "added_to_cart": added_to_cart,
            "started_checkout": started_checkout,
            "completed_purchase": purchased,
            "cart_abandoned": cart_abandoned,
            "cart_value": cart_value if added_to_cart else 0,
            "engagement_score": engagement_score,
            "user_type": user["user_type"],
        })

    logger.info(f"Generated {len(sessions)} sessions, {len(cart_events)} cart events")
    return sessions, cart_events


def write_csv(data, filepath):
    if not data:
        return
    filepath.parent.mkdir(parents=True, exist_ok=True)
    with open(filepath, "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=data[0].keys())
        writer.writeheader()
        writer.writerows(data)
    logger.info(f"Wrote {len(data)} rows to {filepath}")


def main():
    random.seed(SEED)
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    users = generate_users(NUM_USERS)
    write_csv(users, OUTPUT_DIR / "users.csv")

    sessions, cart_events = generate_sessions(users, NUM_SESSIONS)
    write_csv(sessions, OUTPUT_DIR / "sessions.csv")
    write_csv(cart_events, OUTPUT_DIR / "cart_events.csv")

    # Summary
    purchases = sum(1 for s in sessions if s["completed_purchase"])
    abandoned = sum(1 for s in sessions if s["cart_abandoned"])
    revenue = sum(s["cart_value"] for s in sessions if s["completed_purchase"])

    logger.info("--- Web Behavior Data Summary ---")
    logger.info(f"Users:        {len(users):,}")
    logger.info(f"Sessions:     {len(sessions):,}")
    logger.info(f"Purchases:    {purchases:,}")
    logger.info(f"Abandoned:    {abandoned:,}")
    logger.info(f"Revenue:      ${revenue:,.2f}")
    logger.info(f"Cart events:  {len(cart_events):,}")


if __name__ == "__main__":
    main()
