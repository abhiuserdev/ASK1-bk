# Q-Bank Backend

FastAPI backend for the Q-Bank frontend, using Supabase as the database.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Copy `.env.example` to `.env` and fill in your Supabase credentials:
```bash
cp .env.example .env
```

3. Verify connectivity and check if the `qa_items` table exists:
```bash
python setup_supabase.py
```

If the table doesn't exist, the script will print the SQL you need to run in the **Supabase SQL Editor** (found in your Supabase Dashboard).

4. Start the server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`.

## API Endpoints

- `GET /items` — List all Q&A items
- `POST /items` — Create a new Q&A item
- `DELETE /items/{id}` — Delete a Q&A item
- `POST /ask` — Ask a question (checks knowledge base + Wikipedia)
- `GET /health` — Health check
