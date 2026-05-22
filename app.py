from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine
from models import Base
import controllers

# Create all tables in the database
Base.metadata.create_all(bind=engine)

app = FastAPI(title="API Dashboard API")

# Configure CORS
origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers from controllers
# app.include_router(controllers.user_router, prefix="/users", tags=["users"])
import controllers.tipo
import controllers.detector
import controllers.comunication
import controllers.registro

app.include_router(controllers.tipo.router, prefix="/tipos", tags=["tipos"])
app.include_router(controllers.detector.router, prefix="/detectores", tags=["detectores"])
app.include_router(controllers.comunication.router, prefix="/comunications", tags=["comunications"])
app.include_router(controllers.registro.router, prefix="/registros", tags=["registros"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the API Dashboard API"}
