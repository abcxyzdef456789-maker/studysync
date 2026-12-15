// backend/routes/realtime.py
"""
WebSocket endpoint for real‑time metric broadcasting.
Clients connect to ws://<host>/ws/updates and receive JSON messages such as:
{ "type": "metric_update", "payload": { "readinessScore": 84, "stressScore": 42, ... } }
Authentication is performed via a simple JWT placeholder – the token is validated and the active student is attached.
"""

from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from typing import Dict, Any

from services.realtime import manager
from database import store

router = APIRouter(prefix="/ws", tags=["Realtime WebSocket"])

auth_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/token")

async def get_current_student(token: str = Depends(auth_scheme)):
    # In a production system verify JWT signature; here we simply ensure a token exists.
    if not token:
        raise HTTPException(status_code=401, detail="Missing authentication token")
    # For demo purposes, return the globally active student.
    return store.get_active_student()

@router.websocket("/updates")
async def websocket_updates(websocket: WebSocket, student: Dict[str, Any] = Depends(get_current_student)):
    await manager.connect(websocket)
    try:
        # Keep the connection alive – the client may send ping messages.
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        await manager.disconnect(websocket)
    except Exception:
        await manager.disconnect(websocket)
        raise
