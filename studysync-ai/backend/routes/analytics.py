# backend/routes/analytics.py
from fastapi import APIRouter
from database import store

router = APIRouter(prefix="/api/analytics", tags=["Analytics Dashboard"])

@router.get("/")
def get_analytics():
    return store.get_analytics_for_active()
