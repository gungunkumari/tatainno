from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.supplier_routes import router as supplier_router
from app.api.dashboard_routes import router as dashboard_router
from app.api.csv_routes import router as csv_router

app = FastAPI(
title="TrustAI API",
version="1.0.0"
)

app.add_middleware(
CORSMiddleware,
allow_origins=["http://localhost:5173"],
allow_credentials=True,
allow_methods=["*"],
allow_headers=["*"],
)

# Register all API routes

app.include_router(supplier_router)
app.include_router(dashboard_router)
app.include_router(csv_router)

@app.get("/")
def root():
    return {
        "message": "TrustAI Backend Running Successfully"
}

@app.get("/health")
def health():
    return {
        "status": "healthy"
}
