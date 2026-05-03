const express = require("express");
const arbitragePairController = require("../controllers/arbitragePair.controller");
const { authenticate } = require("../middlewares/auth");

const arbitragePairRouter = express.Router();

arbitragePairRouter
  .route("/")
  .post(arbitragePairController.createArbitragePair)
  .get(authenticate, arbitragePairController.getArbitragePairs);

arbitragePairRouter
  .route("/:id")
  .get(authenticate, arbitragePairController.getArbitragePairById)
  .put(arbitragePairController.updateArbitragePair)
  .delete(arbitragePairController.deleteArbitragePair);

module.exports = arbitragePairRouter;
