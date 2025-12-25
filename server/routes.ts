import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Passport Auth
  setupAuth(app);

  // Workers API
  app.get(api.workers.list.path, async (req, res) => {
    const workers = await storage.getWorkers();
    res.json(workers);
  });

  app.post(api.workers.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const worker = await storage.createWorker({
      ...req.body,
      userId: req.user!.id
    });
    res.status(201).json(worker);
  });

  app.patch("/api/workers/:id", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    // Add logic to check if user is admin or the worker themselves
    const updated = await storage.updateWorker(parseInt(req.params.id), req.body);
    res.json(updated);
  });

  // Video Access API
  app.post(api.video.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const access = await storage.createVideoAccess(req.body);
    res.status(201).json(access);
  });

  app.get(api.video.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    // Simplify: return all if admin, or specific if client
    const access = await storage.getVideoAccess(req.user!.id);
    res.json(access);
  });

  // Logs API
  app.get(api.logs.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401); // TODO: Check for admin role
    const logs = await storage.getLogs();
    res.json(logs);
  });

  return httpServer;
}
