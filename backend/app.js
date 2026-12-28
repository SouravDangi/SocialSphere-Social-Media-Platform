import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { Server } from "socket.io";
import { requireAuth } from "./middleware/auth.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/authRoutes.js";
import { createUserRoutes } from "./routes/userRoutes.js";
import mediaRoutes from "./routes/mediaRoutes.js";
import { createPostRoutes } from "./routes/postRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import { createNotificationService } from "./services/notificationService.js";
import { configureSocket } from "./sockets/socket.js";

export function createApplication({ redis = null } = {}) {
  const app = express();
  const origin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
  const io = new Server({
    cors: { origin },
  });
  const notify = createNotificationService(io);

  app.use(cors({ origin }));
  app.use(express.json({ limit: "1mb" }));
  app.use("/api", rateLimit({ windowMs: 60000, limit: 180 }));

  // Public authentication endpoints must be registered before requireAuth.
  app.use("/api", authRoutes);

  // All remaining API routes require a valid JWT.
  app.use("/api", requireAuth);
  app.use("/api", createUserRoutes(notify));
  app.use("/api", mediaRoutes);
  app.use("/api", createPostRoutes({ redis, notify }));
  app.use("/api", messageRoutes);
  app.use("/api", notificationRoutes);

  configureSocket(io, notify);
  app.use(errorHandler);

  return { app, io };
}
