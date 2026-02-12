const Exchange = require("../models/exchange.model");

async function createExchange(req, res, next) {
  try {
    const exchange = await Exchange.create(req.body);
    return res.status(201).json(exchange);
  } catch (error) {
    return next(error);
  }
}

async function getExchanges(_req, res, next) {
  try {
    const exchanges = await Exchange.find().sort({ createdAt: -1 });
    return res.status(200).json(exchanges);
  } catch (error) {
    return next(error);
  }
}

async function getExchangeById(req, res, next) {
  try {
    const exchange = await Exchange.findById(req.params.id);

    if (!exchange) {
      return res.status(404).json({ message: "Exchange no encontrado." });
    }

    return res.status(200).json(exchange);
  } catch (error) {
    return next(error);
  }
}

async function updateExchange(req, res, next) {
  try {
    const exchange = await Exchange.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!exchange) {
      return res.status(404).json({ message: "Exchange no encontrado." });
    }

    return res.status(200).json(exchange);
  } catch (error) {
    return next(error);
  }
}

async function deleteExchange(req, res, next) {
  try {
    const exchange = await Exchange.findByIdAndDelete(req.params.id);

    if (!exchange) {
      return res.status(404).json({ message: "Exchange no encontrado." });
    }

    return res
      .status(200)
      .json({ message: "Exchange eliminado correctamente." });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createExchange,
  getExchanges,
  getExchangeById,
  updateExchange,
  deleteExchange
};
