from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from tasks import router as tasks_router

app = FastAPI()

# Keep your existing CORS configuration here.

# Register task APIs
app.include_router(tasks_router)


# Keep your existing home endpoint
@app.get("/")
def home():
    return {"message": "AgentFlow Backend Running"}


# Keep your existing health endpoint
@app.get("/health")
def health():
    return {"status": "healthy"}