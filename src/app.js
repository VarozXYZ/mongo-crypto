const express = require("express");
const apiRouter = require("./routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(express.json());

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
