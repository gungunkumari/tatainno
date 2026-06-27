from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database.database import get_db
from app.models.supplier import Supplier

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/stats")
def get_dashboard_stats(db: Session = Depends(get_db)):

    total_suppliers = db.query(Supplier).count()

    average_trust_score = db.query(
        func.avg(Supplier.trust_score)
    ).scalar()

    low_risk = db.query(Supplier).filter(
        Supplier.risk_level == "Low"
    ).count()

    medium_risk = db.query(Supplier).filter(
        Supplier.risk_level == "Medium"
    ).count()

    high_risk = db.query(Supplier).filter(
        Supplier.risk_level == "High"
    ).count()

    return {
        "total_suppliers": total_suppliers,
        "average_trust_score": round(
            average_trust_score or 0, 2
        ),
        "low_risk": low_risk,
        "medium_risk": medium_risk,
        "high_risk": high_risk
    }


@router.get("/risk-distribution")
def get_risk_distribution(
    db: Session = Depends(get_db)
):
    low_risk = db.query(Supplier).filter(
        Supplier.risk_level == "Low"
    ).count()

    medium_risk = db.query(Supplier).filter(
        Supplier.risk_level == "Medium"
    ).count()

    high_risk = db.query(Supplier).filter(
        Supplier.risk_level == "High"
    ).count()

    return {
        "low_risk": low_risk,
        "medium_risk": medium_risk,
        "high_risk": high_risk
    }