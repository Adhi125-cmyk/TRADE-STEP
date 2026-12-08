const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({
    name: "TRADESTEP",
    status: "online",
    mode: "educational-simulation",
    markets: ["India (NSE/BSE examples)", "United States (US examples)"]
  });
});

app.use((_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`TRADESTEP is running at http://localhost:${PORT}`);
});
