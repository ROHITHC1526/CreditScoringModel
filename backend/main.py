from datetime import datetime
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

try:
    from .predict import predict_credit
except ImportError:  # pragma: no cover - allows running as a script from the backend folder
    from predict import predict_credit

app = FastAPI(title="Credit Scoring API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class CreditRequest(BaseModel):
    gender: str
    own_car: str
    own_house: str
    children: int
    income: float
    credit_amount: float
    annuity: float
    goods_price: float
    age: int
    employment_days: int
    education: str
    family_status: str
    income_type: str
    housing_type: str
    occupation: str


class ApplicationCreate(BaseModel):
    customer: str
    email: str
    product: str
    amount: float
    purpose: str
    status: str = "Pending Review"
    createdAt: str
    details: str
    risk_level: Optional[str] = "Awaiting score"
    risk_percentage: Optional[float] = 0.0
    default_probability: Optional[float] = 0.0
    prediction: Optional[int] = 0
    notification: Optional[str] = "Application submitted to underwriting"
    offer: Optional[str] = "Underwriting Review"
    term: Optional[str] = "N/A"


class ApplicationDecision(BaseModel):
    application_id: int
    status: str
    decision_message: Optional[str] = None


APPLICATIONS = [
    {
        "id": 1,
        "customer": "Ava Chen",
        "email": "ava@example.com",
        "product": "Premier Credit",
        "amount": 48000,
        "purpose": "Debt consolidation",
        "status": "Pending Review",
        "createdAt": "2026-07-29 09:12",
        "details": "Existing customer application",
        "risk_level": "Low Risk",
        "risk_percentage": 18.7,
        "default_probability": 0.18,
        "prediction": 0,
        "notification": "Awaiting underwriting review.",
        "offer": "Prime",
        "term": "36 months"
    }
]

NOTIFICATIONS = []


@app.get("/")
def home():
    return {"message": "Credit Scoring API Running Successfully"}


@app.post("/predict")
def predict(request: CreditRequest):
    return predict_credit(request)


@app.get("/applications")
def get_applications():
    return APPLICATIONS


@app.post("/applications", status_code=201)
def create_application(request: ApplicationCreate):
    payload = {
        **request.dict(),
        "id": int(datetime.now().timestamp() * 1000)
    }
    APPLICATIONS.insert(0, payload)
    NOTIFICATIONS.insert(0, {
        "id": payload["id"],
        "email": request.email,
        "title": "New application submitted",
        "message": f"{request.product} request received and routed for underwriting.",
        "unread": True,
        "createdAt": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "type": "application"
    })
    return payload


@app.put("/applications/{application_id}/decision")
def update_application_decision(application_id: int, request: ApplicationDecision):
    for item in APPLICATIONS:
        if item["id"] == application_id:
            item["status"] = request.status
            item["reviewedAt"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            item["notification"] = request.decision_message or (
                f"Your loan request has been {request.status.lower()}"
            )
            NOTIFICATIONS.insert(0, {
                "id": int(datetime.now().timestamp() * 1000),
                "email": item["email"],
                "title": f"Application {request.status}",
                "message": item["notification"],
                "unread": True,
                "createdAt": item["reviewedAt"],
                "type": "status"
            })
            return item
    raise HTTPException(status_code=404, detail="Application not found")


@app.get("/notifications/{email}")
def get_notifications(email: str):
    return [item for item in NOTIFICATIONS if item.get("email") == email or item.get("email") == "all"]