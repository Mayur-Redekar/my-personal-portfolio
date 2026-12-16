import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import projectRoutes from "./routes/projects.js";
import contactRoutes from "./routes/contact.js";
import contentRoutes from "./routes/content.js";

dotenv.config();
const app = express();
app.set("trust proxy", 1);
app.disable("x-powered-by");
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin))
        return callback(null, true);
      return callback(new Error("CORS origin rejected"));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    maxAge: 86400,
  }),
);
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()",
  );
  next();
});
app.use(express.json({ limit: "1mb" }));
app.get("/api/health", (_req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res
    .status(connected ? 200 : 503)
    .json({
      status: connected ? "ok" : "unavailable",
      database: connected ? "connected" : "disconnected",
    });
});
app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/content", contentRoutes);
app.use((err, _req, res, _next) => {
  if (err.message === "CORS origin rejected")
    return res.status(403).json({ message: "Request origin is not allowed." });
  console.error("Unhandled request error:", err);
  return res
    .status(500)
    .json({ message: "An unexpected server error occurred." });
});
const PORT = Number(process.env.PORT) || 5000;
if (!process.env.MONGO_URI) {
  console.error("MONGO_URI is required.");
  process.exit(1);
}
if (!process.env.ADMIN_API_KEY || process.env.ADMIN_API_KEY.length < 24) {
  console.error(
    "ADMIN_API_KEY is required and must be at least 24 characters.",
  );
  process.exit(1);
}
try {
  await mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 10000,
  });
  console.log("MongoDB connected");
  const server = app.listen(PORT, () =>
    console.log(`Portfolio API listening on port ${PORT}`),
  );
  const shutdown = (signal) => {
    console.log(`${signal} received. Closing server...`);
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10000).unref();
  };
  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
} catch (error) {
  console.error("Unable to connect to MongoDB:", error.message);
  process.exit(1);
}
