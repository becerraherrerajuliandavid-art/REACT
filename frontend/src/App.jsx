
import { useState } from "react";
import InicioSesion from "./InicioSesion.jsx";
import Usuarios from "./Usuarios.jsx";
import "./App.css";

function App() {
  // Controla la vista que se muestra en pantalla.
  const [vista, setVista] = useState("inicio");

  return (
    <div className="app">
      <nav className="navegacion">
        <button onClick={() => setVista("inicio")}>
          Iniciar sesión
        </button>

        <button onClick={() => setVista("usuarios")}>
          Registrar usuario
        </button>
      </nav>

      <main>
        {vista === "inicio" ? <InicioSesion /> : <Usuarios />}
      </main>
    </div>
  );
}

export default App;
