import "dotenv/config";
import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";
import { statusRouter } from "./routes/status.js";

const PORT = Number(process.env.PORT) || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/mplayer";

const app = express();

app.use(cors());
app.use(express.json());

const mongoClient = new MongoClient(MONGO_URI);

app.use("/api/status", statusRouter(mongoClient));

async function start() {
  try {
    await mongoClient.connect();
    console.log("Connected to MongoDB");
  } catch (err) {
    console.warn("MongoDB not available — server will start without DB:", (err as Error).message);
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start();
