const express = require("express");
const exchangeController = require("../controllers/exchange.controller");
const { authenticate, hasRole } = require("../middlewares/auth");

const exchangeRouter = express.Router();

exchangeRouter
  .route("/")
  .post(authenticate, hasRole("admin"), exchangeController.createExchange)
  .get(exchangeController.getExchanges);

exchangeRouter
  .route("/:id")
  .get(exchangeController.getExchangeById)
  .put(authenticate, hasRole("admin"), exchangeController.updateExchange)
  .delete(authenticate, hasRole("admin"), exchangeController.deleteExchange);

module.exports = exchangeRouter;
