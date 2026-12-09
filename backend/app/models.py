from datetime import datetime, timezone
from sqlalchemy import (
    Boolean,
    DateTime,
    Integer,
    String,
    Text
)
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base

# UTC Timestamp Helper
def get_utc_now():
    return datetime.now(timezone.utc)


# ========================
# SKILLS TABLE
# ========================
class Skill(Base):
    __tablename__ = "skills"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    name: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    icon_class: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    icon_color: Mapped[str] = mapped_column(
        String(30),
        nullable=True
    )

    position: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        default=0,
        index=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=get_utc_now,
        nullable=False
    )

    def __repr__(self):
        return f"<Skill(id={self.id}, name='{self.name}')>"


# ========================
# PROJECTS TABLE
# ========================
class Project(Base):
    __tablename__ = "projects"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=False
    )

    title: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    description: Mapped[str] = mapped_column(
        Text,
        nullable=False
    )

    live_url: Mapped[str] = mapped_column(
        String(500),
        nullable=True
    )

    badge: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
        default="Project"
    )

    glyph: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
        default="{}"
    )

    active_dots: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        default=0
    )

    position: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        default=0,
        index=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=get_utc_now,
        nullable=False
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=get_utc_now,
        onupdate=get_utc_now,
        nullable=False
    )

    def __repr__(self):
        return f"<Project(id={self.id}, title='{self.title}')>"


# ========================
# ADMIN USERS TABLE
# ========================
class AdminUser(Base):
    __tablename__ = "admin_users"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    username: Mapped[str] = mapped_column(
        String(50),
        unique=True,
        nullable=False,
        index=True
    )

    password_hash: Mapped[str] = mapped_column(
        String(255),
        nullable=False
    )

    is_active: Mapped[bool] = mapped_column(
        Boolean,
        default=True,
        nullable=False
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=get_utc_now,
        nullable=False
    )

    def __repr__(self):
        return f"<AdminUser(id={self.id}, username='{self.username}')>"