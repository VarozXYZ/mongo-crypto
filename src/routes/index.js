const express = require("express");
const authRouter = require("./auth.routes");
const tokenRouter = require("./token.routes");
const exchangeRouter = require("./exchange.routes");
const arbitragePairRouter = require("./arbitragePair.routes");

const apiRouter = express.Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/tokens", tokenRouter);
apiRouter.use("/exchanges", exchangeRouter);
apiRouter.use("/arbitrage-pairs", arbitragePairRouter);

module.exports = apiRouter;
