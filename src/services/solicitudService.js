
const API_BASE = "http://localhost:8080/api/solicitud";

export async function listarPorPrioridad() {
  const response = await fetch(`${API_BASE}/listarPorPrioridad`);
  if (!response.ok) {
    throw new Error("Error al listar solicitudes");
  }
  return response.json();
}

export async function crearSolicitud(solicitud) {
  const response = await fetch(`${API_BASE}/crearSolicitud`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(solicitud)
  });

  if (!response.ok) {
    throw new Error("Error al crear solicitud");
  }
  return response.json();
}
export async function eliminarSolicitud(id) {
  const response = await fetch(`${API_BASE}/eliminar/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Error al eliminar solicitud");
  return response.text();
}
