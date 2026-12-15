// backend/services/realtime.py
"""
Realtime service using FastAPI WebSocket.
Provides a connection manager to broadcast updates (e.g., stressScore, readinessScore, prediction) to all authenticated clients.
All messages are JSON with a `type` field.
"""

from typing import List, Dict, Any
from fastapi import WebSocket, WebSocketDisconnect
import asyncio
import json

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []
        self.lock = asyncio.Lock()

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        async with self.lock:
            self.active_connections.append(websocket)

    async def disconnect(self, websocket: WebSocket):
        async with self.lock:
            if websocket in self.active_connections:
                self.active_connections.remove(websocket)

    async def broadcast(self, message: Dict[str, Any]):
        data = json.dumps(message)
        async with self.lock:
            for connection in list(self.active_connections):
                try:
                    await connection.send_text(data)
                except Exception:
                    # Schedule removal of broken connection
                    asyncio.create_task(self.disconnect(connection))

# Global manager instance used by the application
manager = ConnectionManager()
