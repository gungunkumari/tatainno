import pandas as pd

from app.models.supplier import Supplier
from app.services.trust_score import (
    calculate_trust_score,
    calculate_risk_level
)


def import_csv(file, db):
    file.seek(0)
    df = pd.read_csv(file)

    imported = 0

    for _, row in df.iterrows():

        trust_score = calculate_trust_score(
            row["credit_score"],
            row["quality_rating"],
            row["payment_delay"],
            row["delivery_delay"]
        )

        risk_level = calculate_risk_level(trust_score)

        supplier = Supplier(
            supplier_name=row["supplier_name"],
            category=row["category"],
            country=row["country"],
            credit_score=row["credit_score"],
            quality_rating=row["quality_rating"],
            payment_delay=row["payment_delay"],
            delivery_delay=row["delivery_delay"],
            trust_score=trust_score,
            risk_level=risk_level
        )

        db.add(supplier)
        imported += 1

    db.commit()

    return imported