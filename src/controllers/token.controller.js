const Token = require("../models/token.model");

async function createToken(req, res, next) {
  try {
    const token = await Token.create(req.body);
    return res.status(201).json(token);
  } catch (error) {
    return next(error);
  }
}

async function getTokens(_req, res, next) {
  try {
    const tokens = await Token.find().sort({ createdAt: -1 });
    return res.status(200).json(tokens);
  } catch (error) {
    return next(error);
  }
}

async function getTokenById(req, res, next) {
  try {
    const token = await Token.findById(req.params.id);

    if (!token) {
      return res.status(404).json({ message: "Token no encontrado." });
    }

    return res.status(200).json(token);
  } catch (error) {
    return next(error);
  }
}

async function updateToken(req, res, next) {
  try {
    const token = await Token.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!token) {
      return res.status(404).json({ message: "Token no encontrado." });
    }

    return res.status(200).json(token);
  } catch (error) {
    return next(error);
  }
}

async function deleteToken(req, res, next) {
  try {
    const token = await Token.findByIdAndDelete(req.params.id);

    if (!token) {
      return res.status(404).json({ message: "Token no encontrado." });
    }

    return res.status(200).json({ message: "Token eliminado correctamente." });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createToken,
  getTokens,
  getTokenById,
  updateToken,
  deleteToken
};
