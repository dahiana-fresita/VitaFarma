import { getUsuarioByEmail, insertUsuario } from "../models/Usuario.js";
import jwt from "jsonwebtoken";

// LOGIN
export const login = async (req, res) => {
  const { email, clave } = req.body;

  try {
    const usuario = await getUsuarioByEmail(email);
    if (!usuario) return res.status(400).json({ message: "Usuario no encontrado" });
    if (usuario.Clave !== clave) return res.status(401).json({ message: "Contraseña incorrecta" });

    const token = jwt.sign(
      { id: usuario.IdUsuario, email: usuario.Email },
      process.env.JWT_SECRET || "mi_secreto",
      { expiresIn: "2h" }
    );

    res.json({ message: "Login exitoso", token });
  } catch (err) {
    console.error("Error en login:", err);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// REGISTER
export const registerUser = async (req, res) => {
  const { Nombre, Email, Telefono, Direccion, Usuario, Clave } = req.body;

  try {
    console.log("Body recibido:", req.body); // Para depuración

    const existingUser = await getUsuarioByEmail(Email);
    if (existingUser) {
      return res.status(400).json({ message: "El email ya está registrado" });
    }

    await insertUsuario({
      Nombre,
      Email,
      Telefono,
      Direccion,
      Usuario,
      Clave, // sin encriptar por simplicidad
      Rol: "cliente"
    });

    res.status(201).json({ message: "Usuario registrado exitosamente" });
  } catch (error) {
    console.error("Error en registerUser:", error);
    res.status(500).json({ message: "Error al registrar usuario", error: error.message });
  }
};
