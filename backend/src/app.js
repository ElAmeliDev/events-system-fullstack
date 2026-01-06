const pool = require("./db/pool");
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "events-backend" });
});

app.get("/db-health", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT 1 AS ok");
    res.status(200).json({ db: "ok", result: rows[0] });
  } catch (err) {
    next(err);
  }
});


app.use("/api/auth", authRoutes);


app.use((err, req, res, next) => {
  console.error("ERROR OBJECT:", err);

  res.status(500).json({
    error: "Server error",
    message: err?.message || String(err),
    code: err?.code,
    errno: err?.errno,
    sqlState: err?.sqlState,
    sqlMessage: err?.sqlMessage,
  });
});

module.exports = app;