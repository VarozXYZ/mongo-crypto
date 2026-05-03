const express = require("express");
const cors = require("cors");
const apiRouter = require("./routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));

app.get("/", (_req, res) => {
  return res.status(200).json({
    message: "API de crypto arbitrage bots operativa."
  });
});

app.use("/api", apiRouter);

app.use((req, res) => {
  return res.status(404).json({
    message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
  });
});

app.use(errorHandler);

module.exports = app;
