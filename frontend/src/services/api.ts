const API_URL = "http://localhost:8000";

export async function checkHealth() {
  const response = await fetch(`${API_URL}/api/health`);

  if (!response.ok) {
    throw new Error("Erro ao conectar com a API");
  }

  return response.json();
}
