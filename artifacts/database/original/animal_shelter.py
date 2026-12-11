"""
animal_shelter.py
CRUD module for the Grazioso Salvare (AAC) MongoDB database.
"""

from typing import Any, Dict, List, Optional
from pymongo import MongoClient
from pymongo.collection import Collection
from pymongo.errors import PyMongoError


class AnimalShelter:
    """CRUD operations for an animal collection in MongoDB."""

    def __init__(
        self,
        username: str,
        password: str,
        host: str = "localhost",
        port: int = 27017,
        db_name: str = "aac",
        collection_name: str = "animals",
        auth_db: str = "aac",
    ) -> None:
        uri = f"mongodb://{username}:{password}@{host}:{port}/?authSource={auth_db}"
        try:
            self.client: MongoClient = MongoClient(uri)
            self.database = self.client[db_name]
            self.collection: Collection = self.database[collection_name]
        except PyMongoError as e:
            raise RuntimeError(f"Database connection failed: {e}") from e

    def create(self, data: Dict[str, Any]) -> bool:
        if not isinstance(data, dict) or not data:
            return False
        try:
            result = self.collection.insert_one(data)
            return result.acknowledged
        except PyMongoError:
            return False

    def read(self, query: Optional[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
        if query is None:
            query = {}
        if not isinstance(query, dict):
            return []
        try:
            return list(self.collection.find(query))
        except PyMongoError:
            return []

    def update(self, query: Dict[str, Any], update_data: Dict[str, Any], many: bool = True) -> int:
        if not isinstance(query, dict) or not query:
            return 0
        if not isinstance(update_data, dict) or not update_data:
            return 0
        try:
            update_doc = {"$set": update_data}
            if many:
                result = self.collection.update_many(query, update_doc)
            else:
                result = self.collection.update_one(query, update_doc)
            return int(result.modified_count)
        except PyMongoError:
            return 0

    def delete(self, query: Dict[str, Any], many: bool = True) -> int:
        if not isinstance(query, dict) or not query:
            return 0
        try:
            if many:
                result = self.collection.delete_many(query)
            else:
                result = self.collection.delete_one(query)
            return int(result.deleted_count)
        except PyMongoError:
            return 0
