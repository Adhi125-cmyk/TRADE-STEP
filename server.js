
const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");

// Security and middleware
app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));

// Serve frontend files
app.use(express.static(PUBLIC_DIR));

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    name: "TRADESTEP",
    status: "online",
    mode: "educational-simulation",
    markets: [
      "India (NSE/BSE examples)",
      "United States (US examples)"
    ],
    timestamp: new Date().toISOString()
  });
});

// Main website
app.get("/", (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, "index.html"));
});

// Handle all other frontend routes (Express 5 compatible)
app.use((req, res) => {
  res.status(404).sendFile(
    path.join(PUBLIC_DIR, "index.html")
  );
});

// Local server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`TRADESTEP running at http://localhost:${PORT}`);
  });
}

// Export for Vercel
module.exports = app;
