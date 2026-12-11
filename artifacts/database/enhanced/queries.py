import re

FILTERS = {
    'Water Rescue': ('Intact Female', 26, 156, ['Labrador Retriever', 'Chesapeake Bay Retriever', 'Newfoundland']),
    'Mountain or Wilderness Rescue': ('Intact Male', 26, 156, ['German Shepherd', 'Alaskan Malamute', 'Old English Sheepdog', 'Siberian Husky', 'Rottweiler']),
    'Disaster or Individual Tracking': ('Intact Male', 20, 300, ['Doberman Pinscher', 'German Shepherd', 'Golden Retriever', 'Bloodhound', 'Rottweiler'])
}

def build_filter_query(value):
    if value == 'Reset':
        return {}
    if value not in FILTERS:
        raise ValueError('Unknown rescue filter')
    sex, low, high, breeds = FILTERS[value]
    return {'animal_type': 'Dog', 'sex_upon_outcome': sex,
            'age_upon_outcome_in_weeks': {'$gte': low, '$lte': high},
            '$or': [{'breed': {'$regex': re.escape(b), '$options': 'i'}} for b in breeds]}
