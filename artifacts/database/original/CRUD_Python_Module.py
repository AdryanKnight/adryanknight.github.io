# CRUD_Python_Module.py
# CS 340 - Module Four Milestone
# Create + Read functionality using PyMongo

from pymongo import MongoClient
from pymongo.errors import PyMongoError


class CRUD:
    """CRUD class for MongoDB using PyMongo (Create + Read for Module 4)."""

    def __init__(
        self,
        username: str,
        password: str,
        host: str = "127.0.0.1",
        port: int = 27017,
        db_name: str = "aac",
        collection_name: str = "animals",
    ):
        """
        Initialize MongoDB connection.
        Codio-safe defaults:
          - host uses 127.0.0.1 (more reliable than localhost in Codio)
          - authSource is explicitly set to aac
        """
        self.username = username
        self.password = password
        self.host = host
        self.port = port
        self.db_name = db_name
        self.collection_name = collection_name

        try:
            uri = (
                f"mongodb://{self.username}:{self.password}"
                f"@{self.host}:{self.port}/?authSource=aac"
            )
            self.client = MongoClient(uri)
            self.database = self.client[self.db_name]
            self.collection = self.database[self.collection_name]
        except PyMongoError as e:
            print(f"MongoDB connection error: {e}")
            self.client = None
            self.database = None
            self.collection = None

    def create(self, data: dict) -> bool:
        """
        Insert a document into the collection.
        Return True if insert succeeds, else False.
        """
        if self.collection is None:
            return False
        if data is None or not isinstance(data, dict) or len(data) == 0:
            return False

        try:
            result = self.collection.insert_one(data)
            return result.inserted_id is not None
        except PyMongoError as e:
            print(f"Insert error: {e}")
            return False

    def read(self, query: dict) -> list:
        """
        Query documents using find() (NOT find_one()).
        Return results as a list if successful, else an empty list.
        """
        if self.collection is None:
            return []
        if query is None or not isinstance(query, dict):
            return []

        try:
            cursor = self.collection.find(query)
            return list(cursor)
        except PyMongoError as e:
            print(f"Read error: {e}")
            return []

