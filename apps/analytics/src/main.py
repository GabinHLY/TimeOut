import os
import time
import pandas as pd
from sqlalchemy import create_engine

DATABASE_URL = os.getenv('DATABASE_URL', 'postgresql://postgres:postgres@localhost:5432/timeout_db')

def compute_metrics():
    print("Connecting to database...")
    try:
        engine = create_engine(DATABASE_URL)
        print("Connected.")
        
        # Dummy computation
        while True:
            print("Computing metrics...")
            # In real scenario: fetch data
            # df = pd.read_sql("SELECT * FROM matches", engine)
            # print(f"Found {len(df)} matches")
            
            print("Metrics computed. Sleeping...")
            time.sleep(60) # Run every minute
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    compute_metrics()
