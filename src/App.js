import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Home from './Home';
import About from './About';
import "./App.css";

function App() {
  return (
    <Router>
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <h1>Navegación básica</h1>
        <nav>
          <Link to="/home" style={{ marginRight: 12 }}>Inicio</Link>
          <Link to="/about">Acerca</Link>
        </nav>
        <hr />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;