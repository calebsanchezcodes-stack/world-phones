import mongoose from "mongoose";
import bcrypt from "bcryptjs";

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

  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ message: "Todos los campos son requeridos" });

  try {
    const User = mongoose.models.User || mongoose.model("User", new mongoose.Schema({
      username: { type: String, required: true, unique: true },
      email: { type: String, required: true, unique: true },
      password: { type: String, required: true },
    }));

    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) return res.status(400).json({ message: "Usuario o correo ya existe" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    res.status(200).json({ message: "Usuario registrado exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error en el servidor" });
  }
}
