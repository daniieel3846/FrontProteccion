import React, { useEffect, useState } from "react";
import { listarPorPrioridad, eliminarSolicitud } from "../services/solicitudService";

function SolicitudList() {
  const [solicitudes, setSolicitudes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarSolicitudes();
  }, []);

  const cargarSolicitudes = () => {
    listarPorPrioridad()
      .then(data => {
        setSolicitudes(data);
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  };

  const handleEliminar = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar esta solicitud?")) {
      try {
        await eliminarSolicitud(id);
        alert("Solicitud eliminada con éxito");
        cargarSolicitudes(); // recargar lista
      } catch (error) {
        alert("Error al eliminar solicitud");
        console.error(error);
      }
    }
  };

  if (loading) return <div className="alert alert-info">Cargando solicitudes...</div>;

  return (
    <div className="container mt-4">
      <h2 className="mb-3 text-primary">📋 Solicitudes Ordenadas por Prioridad</h2>

      {solicitudes.length === 0 ? (
        <div className="alert alert-warning">No hay solicitudes registradas</div>
      ) : (
        <div className="list-group">
          {solicitudes.map((s, index) => (
            <div key={s.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <h5 className="mb-1">{s.tipo} #{index + 1}</h5>
                <p className="mb-1"><strong>Usuario:</strong> {s.usuario}</p>
                <small className="text-muted">
                  Creado: {new Date(s.fechaCreacion).toLocaleString()}
                </small>
              </div>
              <div>
                <span className="badge bg-primary me-2">Prioridad Manual: {s.prioridad}</span>
                <span className="badge bg-success me-3">Prioridad Calculada: {s.prioridadCalculada}</span>
                {/* 🔹 Icono de basura */}
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => handleEliminar(s.id)}
                >
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SolicitudList;