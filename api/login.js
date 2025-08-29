import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Conexión reutilizable
let cached = global.mongoose;
if (!cached) cached = global.mongoose = { conn: null, promise: null };

async function connectToDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGO_URI).then((mongoose) => mongoose);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

// Handler principal
export default async function handler(req, res) {
  await connectToDB();

  if (req.method !== "POST") return res.status(405).json({ message: "Método no permitido" });

  const { login, password } = req.body;
  if (!login || !password) return res.status(400).json({ message: "Faltan credenciales" });

  try {
    const User = mongoose.models.User || mongoose.model("User", new mongoose.Schema({
      username: { type: String, required: true, unique: true },
      email: { type: String, required: true, unique: true },
      password: { type: String, required: true },
    }));

    const user = await User.findOne({ $or: [{ username: login }, { email: login }] });
    if (!user) return res.status(400).json({ message: "Usuario o contraseña incorrectos" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Usuario o contraseña incorrectos" });

    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.status(200).json({ message: "Login exitoso", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error en el servidor" });
  }
}
