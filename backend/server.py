from fastapi import FastAPI, APIRouter, HTTPException, Depends, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

import os
import logging
import uuid
from datetime import datetime, timezone, timedelta
from typing import List, Optional

import bcrypt
import jwt as pyjwt
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr, ConfigDict


mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

JWT_ALGO = "HS256"
JWT_SECRET = os.environ.get("JWT_SECRET", "change-me")
ADMIN_EMAIL = os.environ.get("ADMIN_EMAIL", "admin@framevora.com")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "admin123")

app = FastAPI(title="FRAMEVORA API")
api_router = APIRouter(prefix="/api")
security = HTTPBearer(auto_error=False)


def _iso(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).isoformat()


def hash_password(pw: str) -> str:
    return bcrypt.hashpw(pw.encode(), bcrypt.gensalt()).decode()


def verify_password(pw: str, hashed: str) -> bool:
    return bcrypt.checkpw(pw.encode(), hashed.encode())


def create_token(email: str) -> str:
    payload = {"sub": email, "exp": datetime.now(timezone.utc) + timedelta(days=7), "type": "access"}
    return pyjwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGO)


async def require_admin(creds: Optional[HTTPAuthorizationCredentials] = Depends(security)):
    if creds is None or not creds.credentials:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = pyjwt.decode(creds.credentials, JWT_SECRET, algorithms=[JWT_ALGO])
    except pyjwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except pyjwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")
    admin = await db.admins.find_one({"email": payload.get("sub")}, {"_id": 0, "password_hash": 0})
    if not admin:
        raise HTTPException(status_code=401, detail="Admin not found")
    return admin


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
    name: str; email: str
    company: Optional[str] = None; service: Optional[str] = None; budget: Optional[str] = None
    message: str
    created_at: str = Field(default_factory=lambda: _iso(datetime.now(timezone.utc)))

class NewsletterCreate(BaseModel):
    email: EmailStr; source: Optional[str] = Field(default="footer", max_length=80)

class Newsletter(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str; source: str = "footer"
    created_at: str = Field(default_factory=lambda: _iso(datetime.now(timezone.utc)))

class ApplicationCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120); email: EmailStr
    role: str = Field(min_length=2, max_length=120)
    portfolio: Optional[str] = Field(default=None, max_length=500)
    cover: str = Field(min_length=5, max_length=4000)

class Application(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str; email: str; role: str
    portfolio: Optional[str] = None; cover: str
    created_at: str = Field(default_factory=lambda: _iso(datetime.now(timezone.utc)))

VALID_CATEGORIES = {"yt-videos", "reels", "thumbnails", "websites"}

class PortfolioCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    category: str = Field(pattern="^(yt-videos|reels|thumbnails|websites)$")
    image_url: str = Field(min_length=4, max_length=800)
    link: Optional[str] = Field(default=None, max_length=800)
    description: Optional[str] = Field(default=None, max_length=600)
    featured: bool = False
    order: int = 0

class Portfolio(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str; category: str; image_url: str
    link: Optional[str] = None; description: Optional[str] = None
    featured: bool = False; order: int = 0
    created_at: str = Field(default_factory=lambda: _iso(datetime.now(timezone.utc)))

class LoginPayload(BaseModel):
    email: EmailStr; password: str


# ----------------- Public routes -----------------

@api_router.get("/")
async def root():
    return {"message": "FRAMEVORA API", "ok": True}

@api_router.post("/contact", response_model=Contact)
async def create_contact(payload: ContactCreate):
    doc = Contact(**payload.model_dump()).model_dump()
    await db.contacts.insert_one(doc)
    return Contact(**doc)

@api_router.get("/contact", response_model=List[Contact])
async def list_contacts(_admin=Depends(require_admin)):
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
async def list_applications(_admin=Depends(require_admin)):
    items = await db.applications.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return [Application(**i) for i in items]


# ----------------- Portfolio (public read, admin write) -----------------

@api_router.get("/portfolio", response_model=List[Portfolio])
async def list_portfolio(category: Optional[str] = None):
    q = {}
    if category and category in VALID_CATEGORIES:
        q["category"] = category
    items = await db.portfolio.find(q, {"_id": 0}).sort([("order", 1), ("created_at", -1)]).to_list(500)
    return [Portfolio(**i) for i in items]

@api_router.post("/portfolio", response_model=Portfolio)
async def create_portfolio(payload: PortfolioCreate, _admin=Depends(require_admin)):
    doc = Portfolio(**payload.model_dump()).model_dump()
    await db.portfolio.insert_one(doc)
    return Portfolio(**doc)

@api_router.put("/portfolio/{item_id}", response_model=Portfolio)
async def update_portfolio(item_id: str, payload: PortfolioCreate, _admin=Depends(require_admin)):
    res = await db.portfolio.find_one_and_update(
        {"id": item_id},
        {"$set": payload.model_dump()},
        return_document=True,
        projection={"_id": 0},
    )
    if not res:
        raise HTTPException(status_code=404, detail="Item not found")
    return Portfolio(**res)

@api_router.delete("/portfolio/{item_id}")
async def delete_portfolio(item_id: str, _admin=Depends(require_admin)):
    res = await db.portfolio.delete_one({"id": item_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"ok": True}


# ----------------- Admin auth -----------------

@api_router.post("/admin/login")
async def admin_login(payload: LoginPayload):
    admin = await db.admins.find_one({"email": payload.email.lower()})
    if not admin or not verify_password(payload.password, admin["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_token(admin["email"])
    return {"token": token, "email": admin["email"]}

@api_router.get("/admin/me")
async def admin_me(admin=Depends(require_admin)):
    return {"email": admin["email"]}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def on_startup():
    email = ADMIN_EMAIL.lower()
    existing = await db.admins.find_one({"email": email})
    hashed = hash_password(ADMIN_PASSWORD)
    if not existing:
        await db.admins.insert_one({"email": email, "password_hash": hashed, "created_at": _iso(datetime.now(timezone.utc))})
        logger.info("Seeded admin: %s", email)
    else:
        if not verify_password(ADMIN_PASSWORD, existing["password_hash"]):
            await db.admins.update_one({"email": email}, {"$set": {"password_hash": hashed}})
            logger.info("Updated admin password for %s", email)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
