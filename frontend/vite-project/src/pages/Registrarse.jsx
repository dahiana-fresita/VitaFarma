import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
<<<<<<< Updated upstream

const Registrarse = () => {
  const [email, setEmail] = useState("");
=======
import axios from "axios";

const Registrarse = () => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [direccion, setDireccion] = useState("");
  const [usuario, setUsuario] = useState("");
>>>>>>> Stashed changes
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

<<<<<<< Updated upstream
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
=======
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nombre || !email || !telefono || !direccion || !usuario || !password || !confirmPassword) {
>>>>>>> Stashed changes
      setError("Por favor, llena todos los campos.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

<<<<<<< Updated upstream
    const storedEmail = localStorage.getItem("userEmail");

    if (storedEmail === email) {
      Swal.fire({
        icon: 'error',
        title: '¡Error!',
        text: 'Este email ya está registrado. Intenta con otro.',
      });
      return;
    }

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    Swal.fire({
      icon: 'success',
      title: '¡Registrado con éxito!',
      text: 'Puedes iniciar sesión ahora.',
    }).then(() => {
      navigate("/iniciarSesion");
    });
=======
    try {
      const response = await axios.post("http://localhost:3000/api/register", {
        Nombre: nombre,
        Email: email,
        Telefono: telefono,
        Direccion: direccion,
        Usuario: usuario,
        Clave: password,
        Rol: "cliente", // por defecto
      });

      if (response.status === 201 || response.status === 200) {
        Swal.fire({
          icon: 'success',
          title: '¡Registrado con éxito!',
          text: 'Ahora puedes iniciar sesión.',
        }).then(() => {
          navigate("/IniciarSesion");
        });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: err.response?.data?.message || "Ocurrió un error al registrarte.",
      });
    }
>>>>>>> Stashed changes
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="logo-container">
          <img className="logo" src="img/logo.jpg" alt="VitaFarma logo" />
          <h1 className="logo-title">VitaFarma</h1>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <h3 className="form-title">Regístrate</h3>
          {error && <p className="error-message">{error}</p>}
<<<<<<< Updated upstream
          <div className="input-group">
            <label htmlFor="email" className="input-label">👤 Email:</label>
=======

          <div className="input-group">
            <label htmlFor="nombre" className="input-label">👤 Nombre:</label>
            <input
              type="text"
              id="nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="input-field"
              placeholder="Ingresa tu nombre"
            />
          </div>

          <div className="input-group">
            <label htmlFor="email" className="input-label">📧 Email:</label>
>>>>>>> Stashed changes
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              placeholder="Ingresa tu email"
            />
          </div>

          <div className="input-group">
<<<<<<< Updated upstream
=======
            <label htmlFor="telefono" className="input-label">📞 Teléfono:</label>
            <input
              type="text"
              id="telefono"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              className="input-field"
              placeholder="Ingresa tu teléfono"
            />
          </div>

          <div className="input-group">
            <label htmlFor="direccion" className="input-label">🏠 Dirección:</label>
            <input
              type="text"
              id="direccion"
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
              className="input-field"
              placeholder="Ingresa tu dirección"
            />
          </div>

          <div className="input-group">
            <label htmlFor="usuario" className="input-label">👤 Usuario:</label>
            <input
              type="text"
              id="usuario"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              className="input-field"
              placeholder="Crea un nombre de usuario"
            />
          </div>

          <div className="input-group">
>>>>>>> Stashed changes
            <label htmlFor="password" className="input-label">🔑 Contraseña:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              placeholder="Ingresa tu contraseña"
            />
          </div>

          <div className="input-group">
            <label htmlFor="confirmPassword" className="input-label">🔒 Confirmar Contraseña:</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="input-field"
              placeholder="Confirma tu contraseña"
            />
          </div>

          <div className="submit-btn-container">
            <button type="submit" className="submit-btn">Registrar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registrarse;
