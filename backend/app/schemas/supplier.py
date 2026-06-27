from pydantic import BaseModel


class SupplierCreate(BaseModel):
    supplier_name: str
    category: str
    country: str
    credit_score: float
    quality_rating: float
    payment_delay: int
    delivery_delay: int


class SupplierResponse(SupplierCreate):
    id: int
    trust_score: float | None = None
    risk_level: str | None = None

    class Config:
        from_attributes = True