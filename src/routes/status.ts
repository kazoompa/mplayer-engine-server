import { Router } from "express";
import type { MongoClient } from "mongodb";

export function statusRouter(mongoClient: MongoClient) {
  const router = Router();

  router.get("/", async (_req, res) => {
    let dbStatus = "disconnected";
    try {
      await mongoClient.db().admin().ping();
      dbStatus = "connected";
    } catch {
      dbStatus = "disconnected";
    }

    res.json({
      status: "ok",
      version: "0.1.0",
      timestamp: new Date().toISOString(),
      db: dbStatus,
    });
  });

  return router;
}
