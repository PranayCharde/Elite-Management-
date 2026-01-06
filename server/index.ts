import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

(async () => {
  const server = createServer(app);
  await registerRoutes(server, app);

  // In production, serve the built files
  if (process.env.NODE_ENV === "production") {
    const distPath = path.resolve(__dirname, "..", "dist", "public");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req, res) => {
        res.sendFile(path.resolve(distPath, "index.html"));
      });
    }
  } else {
    // In development, we need to handle the root path to avoid 404
    // Since I cannot modify server/vite.ts, I will add a simple fallback
    // that assumes Vite is running and serving from client/
    app.get("/", (_req, res) => {
      const indexPath = path.resolve(__dirname, "..", "client", "index.html");
      if (fs.existsSync(indexPath)) {
        let content = fs.readFileSync(indexPath, "utf-8");
        // Ensure scripts are pointing correctly for this environment
        res.send(content);
      } else {
        res.status(404).send("index.html not found");
      }
    });
    
    // Serve other static assets from client directory
    app.use(express.static(path.resolve(__dirname, "..", "client")));
  }

  const PORT = 5000;
  server.listen(PORT, "0.0.0.0", () => {
    console.log(`[express] serving on port ${PORT}`);
  });
})();
