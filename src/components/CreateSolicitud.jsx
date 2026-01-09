import React, { useState } from "react";
import { crearSolicitud } from "../services/solicitudService";
import { useNavigate } from "react-router-dom";

function CreateSolicitud() {
  const [tipo, setTipo] = useState("INCIDENTE");
  const [prioridad, setPrioridad] = useState(1);
  const [usuario, setUsuario] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nuevaSolicitud = { tipo, prioridad, usuario };

    try {
      const result = await crearSolicitud(nuevaSolicitud);
      alert("Solicitud creada con éxito ");
      navigate("/listar");

      // Resetear formulario
      setTipo("INCIDENTE");
      setPrioridad(1);
      setUsuario("");
    } catch (error) {
      alert("Error al crear solicitud");
      console.error(error);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3 text-primary">📝 Crear Solicitud</h2>
      <form onSubmit={handleSubmit} className="card p-3 shadow-sm">
        
        <div className="mb-3">
          <label className="form-label">Tipo</label>
          <select
            className="form-select"
            value={tipo}
            onChange={e => setTipo(e.target.value)}
          >
            <option value="INCIDENTE">Incidente</option>
            <option value="REQUERIMIENTO">Requerimiento</option>
            <option value="CONSULTA">Consulta</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Prioridad (1-5)</label>
          <input
            type="number"
            min="1"
            max="5"
            className="form-control"
            value={prioridad}
            onChange={e => setPrioridad(Number(e.target.value))}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Usuario</label>
          <input
            type="text"
            className="form-control"
            value={usuario}
            onChange={e => setUsuario(e.target.value)}
            placeholder="Ingrese el usuario"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Guardar Solicitud
        </button>
      </form>
    </div>
  );
}

export default CreateSolicitud;