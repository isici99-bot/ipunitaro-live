import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTarotReadingSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Generate a new tarot reading
  app.post("/api/tarot/reading", async (req, res) => {
    try {
      const validatedData = insertTarotReadingSchema.parse(req.body);
      const reading = await storage.createTarotReading(validatedData);
      res.json(reading);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid request data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create tarot reading" });
      }
    }
  });

  // Get tarot readings
  app.get("/api/tarot/readings", async (req, res) => {
    try {
      const userId = req.query.userId ? parseInt(req.query.userId as string) : undefined;
      const readings = await storage.getTarotReadings(userId);
      res.json(readings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tarot readings" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
