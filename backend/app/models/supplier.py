from sqlalchemy import Column, Integer, String, Float
from app.database.database import Base


class Supplier(Base):
    __tablename__ = "suppliers"

    id = Column(Integer, primary_key=True, index=True)
    supplier_name = Column(String(255), nullable=False)
    category = Column(String(100))
    country = Column(String(100))
    credit_score = Column(Float)
    quality_rating = Column(Float)
    payment_delay = Column(Integer)
    delivery_delay = Column(Integer)
    trust_score = Column(Float)
    risk_level = Column(String(50))