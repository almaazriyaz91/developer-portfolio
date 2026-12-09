from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

# Backend Directory
BASE_DIR = Path(__file__).resolve().parent.parent

# Environment File Location
ENV_FILE = BASE_DIR / ".env"

class Settings(BaseSettings):
    # Application Configuration
    APP_NAME: str = "Almaaz Portfolio API"
    APP_ENV: str = "development"
    DEBUG: bool = True

    # Security Configuration
    SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    # Database Configuration
    DATABASE_URL: str = "sqlite:///./data/portfolio.db"
    model_config = SettingsConfigDict(
        env_file=ENV_FILE,
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore"
    )


# Application Settings Instance
settings = Settings()