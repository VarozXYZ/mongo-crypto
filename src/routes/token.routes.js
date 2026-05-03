const express = require("express");
const tokenController = require("../controllers/token.controller");
const { authenticate, hasRole } = require("../middlewares/auth");

const tokenRouter = express.Router();

tokenRouter
  .route("/")
  .post(authenticate, hasRole("admin"), tokenController.createToken)
  .get(tokenController.getTokens);

tokenRouter
  .route("/:id")
  .get(tokenController.getTokenById)
  .put(authenticate, hasRole("admin"), tokenController.updateToken)
  .delete(authenticate, hasRole("admin"), tokenController.deleteToken);

module.exports = tokenRouter;
