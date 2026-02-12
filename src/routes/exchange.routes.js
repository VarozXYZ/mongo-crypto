const express = require("express");
const exchangeController = require("../controllers/exchange.controller");

const exchangeRouter = express.Router();

exchangeRouter
  .route("/")
  .post(exchangeController.createExchange)
  .get(exchangeController.getExchanges);

exchangeRouter
  .route("/:id")
  .get(exchangeController.getExchangeById)
  .put(exchangeController.updateExchange)
  .delete(exchangeController.deleteExchange);

module.exports = exchangeRouter;
