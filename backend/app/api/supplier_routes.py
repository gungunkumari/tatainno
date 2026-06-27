from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.supplier import Supplier
from app.schemas.supplier import SupplierCreate
from app.services.trust_score import (
    calculate_trust_score,
    calculate_risk_level
)

router = APIRouter(
    prefix="/suppliers",
    tags=["Suppliers"]
)


@router.get("/")
def get_suppliers(db: Session = Depends(get_db)):
    suppliers = db.query(Supplier).all()
    return suppliers


@router.get("/rankings")
def get_supplier_rankings(
    db: Session = Depends(get_db)
):
    suppliers = (
        db.query(Supplier)
        .order_by(Supplier.trust_score.desc())
        .all()
    )

    return suppliers


@router.post("/")
def create_supplier(
    supplier: SupplierCreate,
    db: Session = Depends(get_db)
):
    trust_score = calculate_trust_score(
        supplier.credit_score,
        supplier.quality_rating,
        supplier.payment_delay,
        supplier.delivery_delay
    )

    risk_level = calculate_risk_level(trust_score)

    new_supplier = Supplier(
        supplier_name=supplier.supplier_name,
        category=supplier.category,
        country=supplier.country,
        credit_score=supplier.credit_score,
        quality_rating=supplier.quality_rating,
        payment_delay=supplier.payment_delay,
        delivery_delay=supplier.delivery_delay,
        trust_score=trust_score,
        risk_level=risk_level
    )

    db.add(new_supplier)
    db.commit()
    db.refresh(new_supplier)

    return new_supplier


@router.delete("/{supplier_id}")
def delete_supplier(
    supplier_id: int,
    db: Session = Depends(get_db)
):
    supplier = (
        db.query(Supplier)
        .filter(Supplier.id == supplier_id)
        .first()
    )

    if supplier is None:
        return {
            "message": "Supplier not found"
        }

    db.delete(supplier)
    db.commit()

    return {
        "message": "Supplier deleted successfully"
    }