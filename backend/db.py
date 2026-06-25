import os
import json
import uuid
from datetime import datetime

MONGODB_URI = os.getenv("MONGODB_URI", "")
USE_MONGODB = False
db_client = None
mongo_db = None

if MONGODB_URI:
    try:
        from pymongo import MongoClient
        db_client = MongoClient(MONGODB_URI)
        mongo_db = db_client["instashield_ai"]
        USE_MONGODB = True
        print("[DB] Connected to MongoDB database successfully.")
    except Exception as e:
        print(f"[DB] Failed to connect to MongoDB, falling back to JSON. Error: {e}")

# JSON File Fallback Configuration
DATA_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")
JSON_DB_PATH = os.path.join(DATA_DIR, "db.json")

def init_db():
    if not os.path.exists(DATA_DIR):
        os.makedirs(DATA_DIR)
    
    if not os.path.exists(JSON_DB_PATH):
        empty_db = {
            "users": [],
            "scans": [],
            "reports": [],
            "notifications": [],
            "child_links": [],
            "community_reports": []
        }
        with open(JSON_DB_PATH, "w") as f:
            json.dump(empty_db, f, indent=4)
        print("[DB] Initialized local JSON database file.")

if not USE_MONGODB:
    init_db()

def read_json_db():
    try:
        with open(JSON_DB_PATH, "r") as f:
            return json.load(f)
    except Exception as e:
        print(f"[DB] Error reading JSON DB: {e}")
        return {
            "users": [],
            "scans": [],
            "reports": [],
            "notifications": [],
            "child_links": [],
            "community_reports": []
        }

def write_json_db(data):
    try:
        with open(JSON_DB_PATH, "w") as f:
            json.dump(data, f, indent=4)
    except Exception as e:
        print(f"[DB] Error writing JSON DB: {e}")

# DB Helper Operations
def insert_item(collection_name: str, item: dict) -> dict:
    if "id" not in item and "_id" not in item:
        item["id"] = str(uuid.uuid4())
    if "created_at" not in item:
        item["created_at"] = datetime.utcnow().isoformat()
        
    if USE_MONGODB:
        coll = mongo_db[collection_name]
        # MongoDB uses _id. Move id to _id or let Mongo handle it.
        item_copy = item.copy()
        if "id" in item_copy:
            item_copy["_id"] = item_copy["id"]
        coll.insert_one(item_copy)
        return item
    else:
        db = read_json_db()
        if collection_name not in db:
            db[collection_name] = []
        db[collection_name].append(item)
        write_json_db(db)
        return item

def find_items(collection_name: str, query: dict = None) -> list:
    if USE_MONGODB:
        coll = mongo_db[collection_name]
        q = query or {}
        results = list(coll.find(q))
        for r in results:
            if "_id" in r:
                r["id"] = str(r["_id"])
                del r["_id"]
        return results
    else:
        db = read_json_db()
        items = db.get(collection_name, [])
        if not query:
            return items
        
        filtered = []
        for item in items:
            match = True
            for k, v in query.items():
                if item.get(k) != v:
                    match = False
                    break
            if match:
                filtered.append(item)
        return filtered

def find_one_item(collection_name: str, query: dict) -> dict:
    items = find_items(collection_name, query)
    return items[0] if items else None

def update_item(collection_name: str, query: dict, updates: dict) -> bool:
    if USE_MONGODB:
        coll = mongo_db[collection_name]
        result = coll.update_many(query, {"$set": updates})
        return result.modified_count > 0
    else:
        db = read_json_db()
        items = db.get(collection_name, [])
        updated = False
        for item in items:
            match = True
            for k, v in query.items():
                if item.get(k) != v:
                    match = False
                    break
            if match:
                for uk, uv in updates.items():
                    item[uk] = uv
                updated = True
        if updated:
            write_json_db(db)
        return updated

# Specific Domain Helpers
def save_user(user_data: dict):
    return insert_item("users", user_data)

def get_user_by_email(email: str):
    return find_one_item("users", {"email": email})

def get_user_by_username(username: str):
    return find_one_item("users", {"username": username})

def get_users():
    return find_items("users")

def save_scan(scan_data: dict):
    return insert_item("scans", scan_data)

def get_scans(query: dict = None):
    return find_items("scans", query)

def save_report(report_data: dict):
    return insert_item("reports", report_data)

def get_reports(query: dict = None):
    return find_items("reports", query)

def save_notification(notification_data: dict):
    return insert_item("notifications", notification_data)

def get_notifications(query: dict = None):
    return find_items("notifications", query)

def save_child_link(child_data: dict):
    return insert_item("child_links", child_data)

def get_child_links(parent_username: str):
    return find_items("child_links", {"parent_username": parent_username})

def save_community_report(report_data: dict):
    return insert_item("community_reports", report_data)

def get_community_reports():
    return find_items("community_reports")
