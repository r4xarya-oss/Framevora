from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Obscura Studio API")
api_router = APIRouter(prefix="/api")


def _iso(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).isoformat()


# ----------------- Models -----------------

class ContactCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    company: Optional[str] = Field(default=None, max_length=160)
    service: Optional[str] = Field(default=None, max_length=80)
    budget: Optional[str] = Field(default=None, max_length=80)
    message: str = Field(min_length=5, max_length=4000)


class Contact(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    company: Optional[str] = None
    service: Optional[str] = None
    budget: Optional[str] = None
    message: str
    created_at: str = Field(default_factory=lambda: _iso(datetime.now(timezone.utc)))


class NewsletterCreate(BaseModel):
    email: EmailStr
    source: Optional[str] = Field(default="footer", max_length=80)


class Newsletter(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str
    source: str = "footer"
    created_at: str = Field(default_factory=lambda: _iso(datetime.now(timezone.utc)))


class ApplicationCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    role: str = Field(min_length=2, max_length=120)
    portfolio: Optional[str] = Field(default=None, max_length=500)
    cover: str = Field(min_length=5, max_length=4000)


class Application(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    role: str
    portfolio: Optional[str] = None
    cover: str
    created_at: str = Field(default_factory=lambda: _iso(datetime.now(timezone.utc)))


# ----------------- Routes -----------------

@api_router.get("/")
async def root():
    return {"message": "Obscura Studio API", "ok": True}


@api_router.post("/contact", response_model=Contact)
async def create_contact(payload: ContactCreate):
    doc = Contact(**payload.model_dump()).model_dump()
    await db.contacts.insert_one(doc)
    return Contact(**doc)


@api_router.get("/contact", response_model=List[Contact])
async def list_contacts():
    items = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return [Contact(**i) for i in items]


@api_router.post("/newsletter", response_model=Newsletter)
async def subscribe_newsletter(payload: NewsletterCreate):
    existing = await db.newsletter.find_one({"email": payload.email}, {"_id": 0})
    if existing:
        return Newsletter(**existing)
    doc = Newsletter(**payload.model_dump()).model_dump()
    await db.newsletter.insert_one(doc)
    return Newsletter(**doc)


@api_router.post("/applications", response_model=Application)
async def create_application(payload: ApplicationCreate):
    doc = Application(**payload.model_dump()).model_dump()
    await db.applications.insert_one(doc)
    return Application(**doc)


@api_router.get("/applications", response_model=List[Application])
async def list_applications():
    items = await db.applications.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return [Application(**i) for i in items]


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO,
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
