
function Usuarios() {
  // Gestiona el envío del formulario de registro.
  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Registro de usuario enviado correctamente.");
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
          />

          <label htmlFor="apellidos">Ingresa tus apellidos</label>
          <input
            type="text"
            placeholder="Apellidos"
            id="apellidos"
          />

          <label htmlFor="email">Correo electrónico</label>
          <input
            type="email"
            placeholder="Email"
            id="email"
          />

          <label htmlFor="numero">Ingresa tu edad</label>
          <input
            type="number"
            placeholder="Edad"
            id="numero"
          />

          <label htmlFor="contrasena">Contraseña</label>
          <input
            type="password"
            id="contrasena"
          />
        </fieldset>

        <input type="submit" value="Registrate" />
      </div>
    </form>
  );
}

export default Usuarios;
