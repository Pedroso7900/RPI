from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

#Inicializar corretamente a API que iremos utlizar durante o projeto para requisições entre o servidor backend e o front end visual
app = FastAPI(
    title="Renault Perfomance API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

#Agora definir de fato o funcionamento da API, fazer ela rodar programando suas funcionalidades
@app.get("/")
def root():
    return {
        "message": "Renault Performance API funcionando e operante!"
    }

@app.get("/api/health")
def health():
    return {
        "status": "online",
        "application": "Renault Performance"
    }


