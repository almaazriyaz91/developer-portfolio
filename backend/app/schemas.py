from pydantic import BaseModel, ConfigDict, Field, field_validator
from typing import Optional

# ========================
# SKILL SCHEMAS
# ========================
class SkillBase(BaseModel):

    name: str = Field(
        min_length=1,
        max_length=100
    )

    icon_class: str = Field(
        min_length=1,
        max_length=150
    )

    icon_color: Optional[str] = Field(
        default=None,
        max_length=30
    )

    position: int = Field(
        default=0,
        ge=0
    )

    @field_validator("name", "icon_class")
    @classmethod
    def validate_required_strings(cls, value):
        value = value.strip()

        if not value:
            raise ValueError("This field cannot be empty.")
        return value


class SkillCreate(SkillBase):
    pass


class SkillUpdate(BaseModel):

    name: Optional[str] = Field(
        default=None,
        min_length=1,
        max_length=100
    )

    icon_class: Optional[str] = Field(
        default=None,
        min_length=1,
        max_length=150
    )

    icon_color: Optional[str] = Field(
        default=None,
        max_length=30
    )

    position: Optional[int] = Field(
        default=None,
        ge=0
    )


class SkillResponce(SkillBase):
    id: int
    model_config = ConfigDict(from_attributes=True)


# ========================
# PROJECT SCHEMAS
# ========================
class ProjectBase(BaseModel):

    title: str = Field(
        min_length=1,
        max_length=150
    )

    description: str = Field(
        min_length=1
    )

    live_url: Optional[str] = Field(
        default=None,
        max_length=500
    )

    badge: str = Field(
        default="Project",
        max_length=100
    )

    glyph: str = Field(
        default="{}",
        max_length=20
    )

    active_dots: int = Field(
        default=0,
        ge=0
    )

    position: int = Field(
        default=0,
        ge=0
    )

    @field_validator("title", "description", "badge")
    @classmethod
    def validate_project_strings(cls, value):
        value = value.strip()

        if not value:
            raise ValueError("This field cannot be empty.")
        return value


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(BaseModel):

    title: Optional[str] = Field(
        default=None,
        min_length=1,
        max_length=150
    )

    description: Optional[str] = Field(
        default=None,
        min_length=1
    )

    live_url: Optional[str] = Field(
        default=None,
        max_length=500
    )

    badge: Optional[str] = Field(
        default=None,
        max_length=100
    )

    glyph: Optional[str] = Field(
        default=None,
        max_length=20
    )

    active_dots: Optional[int] = Field(
        default=None,
        ge=0
    )

    position: Optional[int] = Field(
        default=None,
        ge=0
    )


class ProjectResponce(ProjectBase):
    id: int
    model_config = ConfigDict(from_attributes=True)


# ========================
# Reorder Schemas
# ========================
class SkillReorder(BaseModel):
    skill_ids: list[int] = Field(
        min_length=1
    )


class ProjectReorder(BaseModel):
    project_ids: list[int] = Field(
        min_length=1
    )


# ===============================
# Portfolio Responce Schemas
# ===============================
class PortfolioResponce(BaseModel):
    skills: list[SkillResponce]
    projects: list[ProjectResponce]