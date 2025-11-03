// server.js
const express = require("express");
const cors = require("cors");
const si = require("systeminformation");

const app = express();
const PORT = 5000;

app.use(cors({
  origin: "http://localhost:3000"
}));
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK" });
});

// System info route
app.get("/api/system", async (req, res) => {
  try {
    const cpu = await si.currentLoad();
    const mem = await si.mem();
    const net = await si.networkStats();
    res.json({
      cpu: cpu.currentLoad.toFixed(2),
      memory: ((mem.used / mem.total) * 100).toFixed(2),
      network: net[0],
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Process list route
app.get("/api/processes", async (req, res) => {
  try {
    const data = await si.processes();
    res.json(data.list);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Kill process route
app.post("/api/kill/:pid", async (req, res) => {
  const pid = req.params.pid;
  try {
    process.kill(pid);
    res.json({ success: true, pid });
  } catch (error) {
    console.error(error); // log server-side
    res.status(500).json({ success: false, error: error.message });
  }
});


app.listen(PORT, () => {
  console.log(`🚀 Task Manager Backend Server running on http://localhost:${PORT}`);
});
