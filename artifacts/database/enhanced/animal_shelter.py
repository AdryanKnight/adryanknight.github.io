import os
from pymongo import MongoClient
from pymongo.errors import PyMongoError

class DatabaseError(RuntimeError):
    pass

def validate_query(query, allow_empty=False):
    if not isinstance(query, dict) or (not query and not allow_empty):
        raise ValueError('A valid query dictionary is required')
    for key, value in query.items():
        if key == '$or':
            if not isinstance(value, list) or not value:
                raise ValueError('Invalid logical filter')
            for item in value:
                validate_query(item)
        elif key not in {'animal_id','animal_type','name','breed','sex_upon_outcome','age_upon_outcome_in_weeks','outcome_type','_id'}:
            raise ValueError('Unsupported query field')
        elif isinstance(value, dict):
            if not value or not set(value) <= {'$gte','$lte','$regex','$options'}:
                raise ValueError('Unsupported query operator')
            for op, val in value.items():
                if op in ('$gte','$lte') and (not isinstance(val,(int,float)) or isinstance(val,bool)):
                    raise ValueError('Numeric range required')
                if op == '$regex' and (not isinstance(val,str) or len(val)>100):
                    raise ValueError('Invalid pattern')
                if op == '$options' and val != 'i':
                    raise ValueError('Unsupported regex option')
        elif isinstance(value,list):
            raise ValueError('Unsupported query value')
    return query

def validate_document(data):
    if not isinstance(data,dict) or not data:
        raise ValueError('Nonempty document required')
    for key, value in data.items():
        if not isinstance(key,str) or key.startswith('$') or '.' in key or key == '_id' or isinstance(value,(dict,list)):
            raise ValueError('Invalid document field or value')
    if 'age_upon_outcome_in_weeks' in data:
        age=data['age_upon_outcome_in_weeks']
        if not isinstance(age,(int,float)) or isinstance(age,bool) or age < 0:
            raise ValueError('Age must be nonnegative')

class AnimalShelter:
    def __init__(self, username=None, password=None, host=None, port=None, db_name='aac', collection_name='animals', auth_db='aac', collection=None):
        self.client=None
        if collection is not None:
            self.collection=collection
            return
        username=username or os.environ.get('MONGO_USERNAME')
        password=password or os.environ.get('MONGO_PASSWORD')
        if not username or not password:
            raise ValueError('Set MONGO_USERNAME and MONGO_PASSWORD')
        try:
            self.client=MongoClient(host or os.getenv('MONGO_HOST','127.0.0.1'), int(port or os.getenv('MONGO_PORT','27017')), username=username,password=password,authSource=auth_db,serverSelectionTimeoutMS=5000)
            self.client.admin.command('ping')
            self.collection=self.client[db_name][collection_name]
        except PyMongoError:
            if self.client is not None: self.client.close()
            raise DatabaseError('Database connection failed') from None
    def _run(self, operation):
        try: return operation()
        except PyMongoError: raise DatabaseError('Database operation failed') from None
    def create(self,data):
        validate_document(data)
        return self._run(lambda: self.collection.insert_one(dict(data)).acknowledged)
    def read(self,query=None):
        query=validate_query({} if query is None else query,True)
        return self._run(lambda: list(self.collection.find(query,{'_id':0})))
    def update(self,query,update_data,many=False):
        validate_query(query); validate_document(update_data)
        method=self.collection.update_many if many else self.collection.update_one
        return self._run(lambda: method(query,{'$set':update_data}).modified_count)
    def delete(self,query,many=False):
        validate_query(query)
        method=self.collection.delete_many if many else self.collection.delete_one
        return self._run(lambda: method(query).deleted_count)
    def close(self):
        if self.client is not None: self.client.close()
