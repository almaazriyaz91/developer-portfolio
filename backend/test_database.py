from app.database import engine, init_db
from app.models import Skill, Project, AdminUser

def test_database():
    print("\nStarting Database Test...")

    # Initialize Database
    init_db()
    print("\nDatabase Initialized Successfully!")

    # Check Database Connection
    tables = list(engine.dialect.get_table_names(engine.connect()))
    print("\nAvailable Database Tables:")

    for table in tables:
        print(f"- {table}")

    # Expected Tables
    expected_tables = {
        "skills",
        "projects",
        "admin_users"
    }

    assert expected_tables.issubset(set(tables)), (
        "One or more database tables are missing!"
    )

    print("\nAll Database Tables Are Verified Successfully!")
    print("\nDATABASE TEST PASSED!")


if __name__ == "__main__":
    test_database()