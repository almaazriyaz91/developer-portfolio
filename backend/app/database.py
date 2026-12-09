from pathlib import Path
from sqlalchemy import create_engine
from sqlalchemy.engine import make_url
from sqlalchemy.orm import DeclarativeBase, sessionmaker
from app.config import settings

# Backend Directory
BASE_DIR = Path(__file__).resolve().parent.parent

# Database URL
database_url = make_url(settings.DATABASE_URL)

# SQLite Configuration
if database_url.get_backend_name() == "sqlite":
    database_path = database_url.database

    # Handle file-based SQLite Databases
    if database_path and database_path != ":memory:":
        db_path = Path(database_path)

        if not db_path.is_absolute():
            db_path = BASE_DIR / db_path

        # Create Database Directory If Missing
        db_path.parent.mkdir(parents=True, exist_ok=True)
        database_url = database_url.set(
            database=str(db_path.resolve())
        )

# SQLAlchemy Engine
connect_args = {}

if database_url.get_backend_name() == "sqlite":
    connect_args["check_same_thread"] = False

engine = create_engine(
    database_url,
    connect_args= connect_args,
    echo= settings.DEBUG
)

# Database Session Factory
SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False,
    expire_on_commit=False
)

# Declarative Base
class Base(DeclarativeBase):
    pass

# Database Dependency
def get_db():
    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()

# Initialize Database Tables
def init_db():
    # Import Models To Register Them With Base.metadata
    from app import models # noqa: F401
    Base.metadata.create_all(bind=engine)