from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import uuid

app = FastAPI()

# Disable CORS. Do not remove this for full-stack development.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

class PersonCreate(BaseModel):
    name: str
    ssn: str

class Person(BaseModel):
    id: str
    name: str
    ssn: str

persons_db: List[Person] = []

@app.get("/healthz")
async def healthz():
    return {"status": "ok"}

@app.get("/persons", response_model=List[Person])
async def get_persons():
    return persons_db

@app.post("/persons", response_model=Person)
async def create_person(person: PersonCreate):
    new_person = Person(
        id=str(uuid.uuid4()),
        name=person.name,
        ssn=person.ssn
    )
    persons_db.append(new_person)
    return new_person

@app.delete("/persons/{person_id}")
async def delete_person(person_id: str):
    global persons_db
    persons_db = [p for p in persons_db if p.id != person_id]
    return {"message": "Person deleted successfully"}
