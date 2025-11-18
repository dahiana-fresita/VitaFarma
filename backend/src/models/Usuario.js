import { sql, getConnection } from "../config/db.js";

export const getUsuarioByEmail = async (email) => {
  const con = await getConnection();
  const result = await con
    .request()
    .input("Email", sql.VarChar(100), email)
    .query("SELECT * FROM Usuarios WHERE Email = @Email");
  return result.recordset[0];
};

export const insertUsuario = async (usuario) => {
  const { Nombre, Email, Telefono, Direccion, Usuario, Clave, Rol } = usuario;
  const con = await getConnection();
  await con
    .request()
    .input("Nombre", sql.VarChar(100), Nombre)
    .input("Email", sql.VarChar(100), Email)
    .input("Telefono", sql.VarChar(20), Telefono)
    .input("Direccion", sql.VarChar(255), Direccion)
    .input("Usuario", sql.VarChar(50), Usuario)
    .input("Clave", sql.VarChar(255), Clave)
    .input("Rol", sql.VarChar(20), Rol)
    .query(
      "INSERT INTO Usuarios (Nombre, Email, Telefono, Direccion, Usuario, Clave, Rol) VALUES (@Nombre, @Email, @Telefono, @Direccion, @Usuario, @Clave, @Rol)"
    );
};
