const mongoose = require("mongoose");
const ArbitragePair = require("../models/arbitragePair.model");
const Exchange = require("../models/exchange.model");
const Token = require("../models/token.model");

const PAIR_POPULATE = [
  { path: "token", select: "symbol name blockchain riskLevel isActive" },
  { path: "buyExchange", select: "name exchangeType status makerFee takerFee" },
  { path: "sellExchange", select: "name exchangeType status makerFee takerFee" }
];

function buildBadRequestError(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

async function validateArbitrageReferences(tokenId, buyExchangeId, sellExchangeId) {
  const ids = [
    { value: tokenId, label: "token" },
    { value: buyExchangeId, label: "buyExchange" },
    { value: sellExchangeId, label: "sellExchange" }
  ];

  for (const id of ids) {
    if (!mongoose.isValidObjectId(id.value)) {
      throw buildBadRequestError(`El campo ${id.label} debe ser un ObjectId valido.`);
    }
  }

  if (String(buyExchangeId) === String(sellExchangeId)) {
    throw buildBadRequestError(
      "El exchange de compra y el exchange de venta deben ser distintos."
    );
  }

  const [token, buyExchange, sellExchange] = await Promise.all([
    Token.findById(tokenId),
    Exchange.findById(buyExchangeId),
    Exchange.findById(sellExchangeId)
  ]);

  if (!token) {
    throw buildBadRequestError("El token indicado no existe.");
  }

  if (!buyExchange) {
    throw buildBadRequestError("El exchange de compra indicado no existe.");
  }

  if (!sellExchange) {
    throw buildBadRequestError("El exchange de venta indicado no existe.");
  }
}

async function createArbitragePair(req, res, next) {
  try {
    const { token, buyExchange, sellExchange } = req.body;
    await validateArbitrageReferences(token, buyExchange, sellExchange);

    const pair = await ArbitragePair.create(req.body);
    await pair.populate(PAIR_POPULATE);

    return res.status(201).json(pair);
  } catch (error) {
    return next(error);
  }
}

async function getArbitragePairs(_req, res, next) {
  try {
    const pairs = await ArbitragePair.find()
      .populate(PAIR_POPULATE)
      .sort({ createdAt: -1 });

    return res.status(200).json(pairs);
  } catch (error) {
    return next(error);
  }
}

async function getArbitragePairById(req, res, next) {
  try {
    const pair = await ArbitragePair.findById(req.params.id).populate(
      PAIR_POPULATE
    );

    if (!pair) {
      return res
        .status(404)
        .json({ message: "Par de arbitraje no encontrado." });
    }

    return res.status(200).json(pair);
  } catch (error) {
    return next(error);
  }
}

async function updateArbitragePair(req, res, next) {
  try {
    const pair = await ArbitragePair.findById(req.params.id);

    if (!pair) {
      return res
        .status(404)
        .json({ message: "Par de arbitraje no encontrado." });
    }

    const tokenId = req.body.token || pair.token;
    const buyExchangeId = req.body.buyExchange || pair.buyExchange;
    const sellExchangeId = req.body.sellExchange || pair.sellExchange;
    await validateArbitrageReferences(tokenId, buyExchangeId, sellExchangeId);

    pair.set(req.body);
    await pair.save();
    await pair.populate(PAIR_POPULATE);

    return res.status(200).json(pair);
  } catch (error) {
    return next(error);
  }
}

async function deleteArbitragePair(req, res, next) {
  try {
    const pair = await ArbitragePair.findByIdAndDelete(req.params.id);

    if (!pair) {
      return res
        .status(404)
        .json({ message: "Par de arbitraje no encontrado." });
    }

    return res
      .status(200)
      .json({ message: "Par de arbitraje eliminado correctamente." });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createArbitragePair,
  getArbitragePairs,
  getArbitragePairById,
  updateArbitragePair,
  deleteArbitragePair
};
