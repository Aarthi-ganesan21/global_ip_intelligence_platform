import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { db } from "../src/db";
import { users, ipAssets } from "../src/db/schema";
import { eq } from "drizzle-orm";
import { AuthController } from "./controller/AuthController";
import { UserController } from "./controller/UserController";
import { IPAssetController } from "./controller/IPAssetController";
import { AIAnalysisController } from "./controller/AIAnalysisController";
import { DashboardController } from "./controller/DashboardController";
import { NotificationController } from "./controller/NotificationController";
import { DataLoader } from "./util/DataLoader";

async function startServer() {
  const app = express();
  const PORT = 3000;

  await DataLoader.loadInitialData();

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Auth & User Routes
  app.post("/api/auth/login", AuthController.login);
  app.post("/api/auth/register", AuthController.register);
  app.get("/api/user/:id", UserController.getProfile);

  // IP Asset Routes
  app.get("/api/assets", IPAssetController.getMyAssets); // Note: updated to use controller
  app.post("/api/analyze", AIAnalysisController.analyze);
  app.get("/api/dashboard/stats", DashboardController.getStats);
  app.get("/api/notifications", NotificationController.getMyNotifications);
  app.put("/api/notifications/:id/read", NotificationController.markRead);

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      root: path.join(process.cwd(), "frontend"),
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
