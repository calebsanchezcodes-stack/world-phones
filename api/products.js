import { MongoClient } from "mongodb";

let cachedClient = global.mongoClient;
let cachedDb = global.mongoDb;

async function connectToDB() {
  if (cachedClient && cachedDb) return { client: cachedClient, db: cachedDb };
  const client = new MongoClient(process.env.MONGO_URI);
  await client.connect();
  const db = client.db("worldphones");
  cachedClient = client;
  cachedDb = db;
  global.mongoClient = client;
  global.mongoDb = db;
  return { client, db };
}

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ message: "Método no permitido" });
  try {
    const { db } = await connectToDB();
    const products = await db.collection("products").find({}).toArray();
    res.status(200).json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error en el servidor" });
  }
}
