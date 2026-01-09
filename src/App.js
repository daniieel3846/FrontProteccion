import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import SolicitudList from "./components/SolicitudList";
import CreateSolicitud from "./components/CreateSolicitud";

function App() {
  return (
    <Router>
      <div>
        <h1>Gestión de Solicitudes</h1>
        <nav className="container mt-3">
          <Link to="/listar" className="btn btn-primary me-2">
            Ver Lista
          </Link>
          <Link to="/crear" className="btn btn-success">
            Crear Solicitud
          </Link>
        </nav>
        <Routes>
          <Route path="/listar" element={<SolicitudList />} />
          <Route path="/crear" element={<CreateSolicitud />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;