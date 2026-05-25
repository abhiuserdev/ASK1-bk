from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional


class QAItemBase(BaseModel):
    question: str = Field(..., min_length=1)
    answer: str = Field(..., min_length=1)
    source: Optional[str] = Field(default=None)


class QAItemCreate(QAItemBase):
    pass


class QAItem(QAItemBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class AskRequest(BaseModel):
    question: str = Field(..., min_length=1)


class AskResponse(BaseModel):
    question: str
    answer: str
    source: str
