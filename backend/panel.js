const API_URL = "http://localhost:3001/search";

async function buscarDiagnostico(query) {
  const res = await fetch(`${API_URL}?q=${encodeURIComponent(query)}`);
  const data = await res.json();
  return data;
}
