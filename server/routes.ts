import type { Express } from "express";
import type { Server } from "http";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Mock endpoint for the contact form to prevent errors
  app.post("/api/contact", (req, res) => {
    res.status(201).json({ message: "Inquiry received (Frontend Only Mode)" });
  });

  return httpServer;
}
