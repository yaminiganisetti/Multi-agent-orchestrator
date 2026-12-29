
from database import engine, Base
import models

# Create all database tables
Base.metadata.create_all(bind=engine)

print("Database tables created successfully!")

# Display created table names
print("Available tables:")

for table_name in Base.metadata.tables:
    print("-", table_name)
