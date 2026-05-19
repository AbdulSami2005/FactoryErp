import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = 3000;

  // Real-time data simulation
  setInterval(() => {
    const telemetryData = {
      timestamp: new Date().toISOString(),
      production: {
        current: Math.floor(12482 + Math.random() * 100),
        trend: `+${(5.2 + Math.random()).toFixed(1)}% vs last shift`,
        dailyPercent: Math.floor(75 + Math.random() * 5),
        activeRuns: Math.floor(22 + Math.random() * 4),
      },
      efficiency: Math.floor(82 + Math.random() * 10),
      machines: {
        active: Math.floor(40 + Math.random() * 5),
        stats: [
          { id: 'MCH-CNC-01', temp: (45 + Math.random() * 10).toFixed(1), vib: (1.2 + Math.random() * 0.5).toFixed(2) },
          { id: 'MCH-LSR-02', temp: (38 + Math.random() * 5).toFixed(1), vib: (0.8 + Math.random() * 0.3).toFixed(2) },
          { id: 'MCH-ROB-03', temp: (52 + Math.random() * 15).toFixed(1), vib: (2.1 + Math.random() * 1.2).toFixed(2) },
          { id: 'PRESS-HYD-04', temp: (60 + Math.random() * 8).toFixed(1), vib: (3.5 + Math.random() * 0.8).toFixed(2) },
        ]
      },
      network: {
        throughput: Math.floor(400 + Math.random() * 100),
        latency: Math.floor(10 + Math.random() * 5),
        packetLoss: (Math.random() * 0.05).toFixed(2),
        downstream: Math.floor(200 + Math.random() * 100),
        upstream: Math.floor(100 + Math.random() * 50),
      }
    };
    io.emit("telemetry", telemetryData);
  }, 5000); // Send every 5 seconds

  // Handle socket connections
  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);
    
    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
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

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
