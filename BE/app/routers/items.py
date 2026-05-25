from fastapi import APIRouter, HTTPException
from app.database import get_client
from app.models import QAItem, QAItemCreate

router = APIRouter(prefix="/items", tags=["items"])


@router.get("", response_model=list[QAItem])
async def list_items():
    """Get all Q&A items."""
    client = get_client()
    r = await client.get("/qa_items", params={"select": "*", "order": "created_at.desc"})
    if r.status_code >= 400:
        raise HTTPException(status_code=r.status_code, detail=r.text)
    return r.json() or []


@router.post("", response_model=QAItem, status_code=201)
async def create_item(item: QAItemCreate):
    """Create a new Q&A item."""
    client = get_client()
    r = await client.post("/qa_items", json=item.model_dump(exclude_none=True))
    if r.status_code >= 400:
        raise HTTPException(status_code=r.status_code, detail=r.text)
    data = r.json()
    if not data:
        raise HTTPException(status_code=500, detail="Failed to create item")
    return data[0]


@router.delete("/{item_id}")
async def delete_item(item_id: int):
    """Delete a Q&A item by ID."""
    client = get_client()
    r = await client.delete("/qa_items", params={"id": f"eq.{item_id}"})
    if r.status_code >= 400:
        raise HTTPException(status_code=r.status_code, detail=r.text)
    data = r.json()
    if not data:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"message": "Item deleted", "id": item_id}
