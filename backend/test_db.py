
from database import engine

try:
    # Test database connection
    with engine.connect() as connection:
        print("Database connection successful!")

except Exception as e:
    print("Database connection failed!")
    print("Error:", e)
