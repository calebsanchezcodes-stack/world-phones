import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cors from "cors";
import 'dotenv/config'; // carga variables de .env
import productsRouter from "./routes/products.js"; // ruta de productos

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// ================================
// 📌 Esquema de Usuario en MongoDB
// ================================
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

const User = mongoose.models.User || mongoose.model("User", userSchema);

// ================================
// 📌 Registro de Usuario
// ================================
app.post("/api/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password)
      return res.status(400).json({ message: "Todos los campos son requeridos" });

    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) return res.status(400).json({ message: "Usuario o correo ya existe" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    res.status(200).json({ message: "Usuario registrado exitosamente" });
  } catch (err) {
    console.error("❌ Error en /register:", err);
    res.status(500).json({ message: "Error en el servidor" });
  }
});

// ================================
// 📌 Login de Usuario
// ================================
app.post("/api/login", async (req, res) => {
  try {
    const { login, password } = req.body;
    const user = await User.findOne({ $or: [{ username: login }, { email: login }] });
    if (!user) return res.status(400).json({ message: "Credenciales inválidas" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Credenciales inválidas" });

    const token = jwt.sign(
      { id: user._id, username: user.username, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({ message: "Login exitoso", token });
  } catch (err) {
    console.error("❌ Error en /login:", err);
    res.status(500).json({ message: "Error en el servidor" });
  }
});

// ================================
// 📌 Rutas de productos
// ================================
app.use("/api/products", productsRouter);

// ================================
// 📌 Conexión a MongoDB Atlas
// ================================
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Conectado a MongoDB Atlas");
    app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));
  })
  .catch(err => console.error("❌ Error al conectar a MongoDB Atlas:", err));
