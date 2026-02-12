const express = require("express");
const tokenRouter = require("./token.routes");
const exchangeRouter = require("./exchange.routes");
const arbitragePairRouter = require("./arbitragePair.routes");

const apiRouter = express.Router();

apiRouter.use("/tokens", tokenRouter);
apiRouter.use("/exchanges", exchangeRouter);
apiRouter.use("/arbitrage-pairs", arbitragePairRouter);

module.exports = apiRouter;
