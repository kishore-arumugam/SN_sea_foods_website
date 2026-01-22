from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

# Allow CORS for all origins (simplifies deployment for this demo)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Data Models ---
class MenuItem(BaseModel):
    id: int
    name: str
    price: str
    description: str
    image: str
    tags: List[str]

class ContactForm(BaseModel):
    name: str
    email: str
    message: str

# --- Mock Data (GenZ Vibe) ---
MENU_ITEMS = [
    {
        "id": 1,
        "name": "Cyber Salmon",
        "price": "$25",
        "description": "Omega-3 overloaded. Grilled to perfection with a glitch of lemon.",
        "image": "/images/salmon.png",
        "tags": ["🔥 Hot", "🐟 Fresh"]
    },
    {
        "id": 2,
        "name": "King Crab Z",
        "price": "$45",
        "description": "Legs for days. Steamed and served with melted galaxy butter.",
        "image": "/images/crab.png",
        "tags": ["👑 King", "🦀 Big"]
    },
    {
        "id": 3,
        "name": "Lobster Drip",
        "price": "$35",
        "description": "The main character energy. Succulent tail with garlic vibes.",
        "image": "/images/lobster.png",
        "tags": ["💧 Juicy", "🦞 Fancy"]
    },
    {
        "id": 4,
        "name": "Shrimp Stack",
        "price": "$20",
        "description": "No cap, just straight up jumbo shrimp. Grill or chill.",
        "image": "/images/shrimp.png",
        "tags": ["🍤 Stacked"]
    }
]

# --- Routes ---
@app.get("/")
def read_root():
    return {"message": "Welcome to SN Sea Foods API 🌊"}

@app.get("/api/menu", response_model=List[MenuItem])
def get_menu():
    return MENU_ITEMS

@app.post("/api/contact")
def submit_contact(form: ContactForm):
    # In a real app, save to DB or send email
    print(f"Update: New message from {form.name} <{form.email}>: {form.message}")
    return {"status": "success", "message": "Message sent! We'll slide into your DMs soon."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
