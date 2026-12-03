
import { useState } from "react";

// Endpoint del backend para registrar usuarios
const API_URL = "http://localhost:3000/api/usuarios";

// Estado inicial del formulario; también sirve para limpiarlo
const FORMULARIO_VACIO = {
  nombre: "",
  apellido: "",
  email: "",
  edad: "",
  password: "",
};

/**
 * Formulario de registro de usuario.
 * Envía los datos al backend y muestra el resultado.
 */
function Usuarios() {
  const [datos, setDatos] = useState(FORMULARIO_VACIO);
  const [mensaje, setMensaje] = useState("");

  // Actualiza el campo que cambió, usando el atributo name del input
  const handleChange = (event) => {
    setDatos({ ...datos, [event.target.name]: event.target.value });
  };

  // Gestiona el envío del formulario de registro
  const handleSubmit = async (event) => {
    event.preventDefault(); // evita que la página se recargue

    try {
      const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Solo se envían los campos que espera la API
        body: JSON.stringify({
          nombre: datos.nombre,
          apellido: datos.apellido,
          email: datos.email,
          password: datos.password,
        }),
      });

      const resultado = await respuesta.json();

      if (respuesta.ok) {
        setMensaje("Usuario registrado correctamente");
        setDatos(FORMULARIO_VACIO);
      } else {
        setMensaje(resultado.error);
      }
    } catch (error) {
      setMensaje("No se pudo conectar con el servidor");
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>REGISTRO DE USUARIO</h2>

      <div className="inputs">
        <fieldset>
          <legend>Datos personales</legend>

          <label htmlFor="nombre">Ingresa tus nombres</label>
          <input
            type="text"
            placeholder="Nombre completo"
            id="nombre"
            name="nombre"
            value={datos.nombre}
            onChange={handleChange}
            required
          />

          <label htmlFor="apellido">Ingresa tus apellidos</label>
          <input
            type="text"
            placeholder="Apellidos"
            id="apellido"
            name="apellido"
            value={datos.apellido}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Correo electrónico</label>
          <input
            type="email"
            placeholder="Email"
            id="email"
            name="email"
            value={datos.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="edad">Ingresa tu edad</label>
          <input
            type="number"
            placeholder="Edad"
            id="edad"
            name="edad"
            value={datos.edad}
            onChange={handleChange}
          />

          <label htmlFor="password">Contraseña (mínimo 8 caracteres)</label>
          <input
            type="password"
            id="password"
            name="password"
            minLength={8}
            value={datos.password}
            onChange={handleChange}
            required
          />
        </fieldset>

        <input type="submit" value="Registrate" />
      </div>

      {mensaje && <p>{mensaje}</p>}
    </form>
  );
}

export default Usuarios;
