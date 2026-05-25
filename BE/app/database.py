import os
import httpx
from app.config import get_settings

_settings = get_settings()

BASE_URL = f"{_settings.supabase_url}/rest/v1"
HEADERS = {
    "apikey": _settings.supabase_key,
    "Authorization": f"Bearer {_settings.supabase_key}",
    "Content-Type": "application/json",
    "Prefer": "return=representation",
}

client = httpx.AsyncClient(base_url=BASE_URL, headers=HEADERS)


def get_client() -> httpx.AsyncClient:
    return client
