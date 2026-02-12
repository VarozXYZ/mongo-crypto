const express = require("express");
const tokenController = require("../controllers/token.controller");

const tokenRouter = express.Router();

tokenRouter
  .route("/")
  .post(tokenController.createToken)
  .get(tokenController.getTokens);

tokenRouter
  .route("/:id")
  .get(tokenController.getTokenById)
  .put(tokenController.updateToken)
  .delete(tokenController.deleteToken);

module.exports = tokenRouter;
