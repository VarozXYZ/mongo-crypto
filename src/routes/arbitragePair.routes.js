const express = require("express");
const arbitragePairController = require("../controllers/arbitragePair.controller");

const arbitragePairRouter = express.Router();

arbitragePairRouter
  .route("/")
  .post(arbitragePairController.createArbitragePair)
  .get(arbitragePairController.getArbitragePairs);

arbitragePairRouter
  .route("/:id")
  .get(arbitragePairController.getArbitragePairById)
  .put(arbitragePairController.updateArbitragePair)
  .delete(arbitragePairController.deleteArbitragePair);

module.exports = arbitragePairRouter;
