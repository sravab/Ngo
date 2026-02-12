from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import re


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class PatientSupportCreate(BaseModel):
    full_name: str
    age: int
    contact_number: str
    email: EmailStr
    medical_issue: str
    description: str
    location: str

class PatientSupport(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    full_name: str
    age: int
    contact_number: str
    email: str
    medical_issue: str
    description: str
    location: str
    ai_summary: str
    priority: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class VolunteerCreate(BaseModel):
    name: str
    skills: str
    availability: str
    contact: str
    area_of_service: str

class Volunteer(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    skills: str
    availability: str
    contact: str
    area_of_service: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# AI Summary Generator (Simulated Pattern-Based)
def generate_ai_summary(description: str, medical_issue: str) -> tuple[str, str]:
    """
    Generate AI summary based on keywords and patterns.
    Returns: (summary, priority)
    """
    description_lower = description.lower()
    issue_lower = medical_issue.lower()
    
    # Emergency keywords
    emergency_keywords = [
        'chest pain', 'heart attack', 'stroke', 'bleeding', 'severe pain',
        'unconscious', 'difficulty breathing', 'choking', 'seizure',
        'head injury', 'poisoning', 'accident', 'trauma', 'critical'
    ]
    
    # Mental health keywords
    mental_health_keywords = [
        'anxiety', 'depression', 'stress', 'mental', 'suicide',
        'self-harm', 'panic', 'psychological', 'emotional'
    ]
    
    # Respiratory keywords
    respiratory_keywords = [
        'cough', 'fever', 'cold', 'flu', 'breathing', 'asthma',
        'pneumonia', 'covid', 'respiratory', 'congestion'
    ]
    
    # Cardiac keywords
    cardiac_keywords = [
        'heart', 'cardiac', 'chest', 'blood pressure', 'hypertension',
        'palpitation', 'cardiovascular'
    ]
    
    # Chronic condition keywords
    chronic_keywords = [
        'diabetes', 'chronic', 'long-term', 'ongoing', 'regular medication'
    ]
    
    # Check for emergency
    if 'emergency' in issue_lower or any(keyword in description_lower for keyword in emergency_keywords):
        if any(keyword in description_lower for keyword in cardiac_keywords):
            return "High priority cardiac-related emergency case. Immediate medical attention required.", "High"
        return "Critical emergency case requiring immediate medical intervention.", "High"
    
    # Check for mental health
    if 'mental health' in issue_lower or any(keyword in description_lower for keyword in mental_health_keywords):
        if any(word in description_lower for word in ['suicide', 'self-harm', 'harm myself']):
            return "Urgent mental health crisis requiring immediate psychological support.", "High"
        return "Mental health support needed. Counseling and emotional care recommended.", "Medium"
    
    # Check for respiratory issues
    if any(keyword in description_lower for keyword in respiratory_keywords):
        if 'severe' in description_lower or 'difficulty breathing' in description_lower:
            return "Severe respiratory condition requiring prompt medical evaluation.", "High"
        return "Respiratory symptoms detected. General medical consultation advised.", "Medium"
    
    # Check for medication support
    if 'medication' in issue_lower or 'medicine' in description_lower:
        if any(keyword in description_lower for keyword in chronic_keywords):
            return "Chronic condition medication support needed. Regular follow-up required.", "Medium"
        return "Medication assistance requested. Pharmacy support recommended.", "Low"
    
    # General consultation
    if 'general consultation' in issue_lower:
        return "General health consultation requested. Routine medical check-up advised.", "Low"
    
    # Default case
    return "Medical support request received. Standard assessment and care recommended.", "Medium"


# Routes
@api_router.get("/")
async def root():
    return {"message": "Healthcare Support API - Ready to serve"}

@api_router.post("/patient", response_model=PatientSupport)
async def create_patient_request(input: PatientSupportCreate):
    """
    Create a new patient support request with AI-generated summary
    """
    # Generate AI summary
    ai_summary, priority = generate_ai_summary(input.description, input.medical_issue)
    
    # Create patient object
    patient_dict = input.model_dump()
    patient_dict['ai_summary'] = ai_summary
    patient_dict['priority'] = priority
    patient_obj = PatientSupport(**patient_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = patient_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.patient_requests.insert_one(doc)
    return patient_obj

@api_router.get("/patients", response_model=List[PatientSupport])
async def get_patient_requests():
    """
    Get all patient support requests
    """
    # Exclude MongoDB's _id field from the query results
    patients = await db.patient_requests.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for patient in patients:
        if isinstance(patient['timestamp'], str):
            patient['timestamp'] = datetime.fromisoformat(patient['timestamp'])
    
    return patients

@api_router.post("/volunteer", response_model=Volunteer)
async def create_volunteer_registration(input: VolunteerCreate):
    """
    Create a new volunteer registration
    """
    volunteer_dict = input.model_dump()
    volunteer_obj = Volunteer(**volunteer_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = volunteer_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.volunteers.insert_one(doc)
    return volunteer_obj

@api_router.get("/volunteers", response_model=List[Volunteer])
async def get_volunteers():
    """
    Get all volunteer registrations
    """
    # Exclude MongoDB's _id field from the query results
    volunteers = await db.volunteers.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for volunteer in volunteers:
        if isinstance(volunteer['timestamp'], str):
            volunteer['timestamp'] = datetime.fromisoformat(volunteer['timestamp'])
    
    return volunteers

@api_router.post("/generate-summary")
async def generate_summary(description: str, medical_issue: str):
    """
    Generate AI summary for real-time preview (without saving)
    """
    summary, priority = generate_ai_summary(description, medical_issue)
    return {"summary": summary, "priority": priority}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()