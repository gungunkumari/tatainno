from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.services.csv_service import import_csv

router = APIRouter(
    prefix="/csv",
    tags=["CSV Upload"]
)


@router.post("/upload")
async def upload_csv(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    rows = import_csv(file.file, db)

    return {
        "filename": file.filename,
        "rows_imported": rows,
        "message": "CSV imported successfully!"
    }