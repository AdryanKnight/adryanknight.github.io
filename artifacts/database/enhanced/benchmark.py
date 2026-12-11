"""Compare forced collection scan and compound index on the existing dataset."""
import json
from animal_shelter import AnimalShelter
from queries import FILTERS, build_filter_query

def main():
    db=AnimalShelter()
    try:
        c=db.collection
        index=c.create_index([('animal_type',1),('sex_upon_outcome',1),('age_upon_outcome_in_weeks',1)])
        for name in FILTERS:
            query=build_filter_query(name)
            for hint in ({'$natural':1},index):
                result=c.database.command('explain',{'find':c.name,'filter':query,'hint':hint},verbosity='executionStats')['executionStats']
                print(json.dumps({'filter':name,'hint':hint,**{k:result[k] for k in ('nReturned','totalDocsExamined','totalKeysExamined','executionTimeMillis')}}))
    finally: db.close()
if __name__=='__main__': main()
