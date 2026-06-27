def calculate_trust_score(
    credit_score,
    quality_rating,
    payment_delay,
    delivery_delay
):
    payment_score = max(0, 100 - (payment_delay * 5))
    delivery_score = max(0, 100 - (delivery_delay * 5))

    trust_score = (
        credit_score * 0.35 +
        quality_rating * 0.35 +
        payment_score * 0.15 +
        delivery_score * 0.15
    )

    return round(trust_score, 2)


def calculate_risk_level(trust_score):
    if trust_score >= 80:
        return "Low"

    elif trust_score >= 60:
        return "Medium"

    else:
        return "High"