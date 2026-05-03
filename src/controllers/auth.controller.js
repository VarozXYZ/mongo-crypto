const User = require("../models/user.model");
const { generateTokens, verifyRefreshToken } = require("../utils/jwt");

async function register(req, res, next) {
  try {
    const { username, password, roles } = req.body;

    const exists = await User.findOne({ username });
    if (exists) {
      return res.status(400).json({ message: "El usuario ya existe." });
    }

    const user = await User.create({ username, password, roles });

    return res.status(201).json({
      user,
      ...generateTokens(user)
    });
  } catch (error) {
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Credenciales incorrectas." });
    }

    return res.status(200).json(generateTokens(user));
  } catch (error) {
    return next(error);
  }
}

async function refresh(req, res, next) {
  try {
    const { refresh: refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ message: "Refresh token requerido." });
    }

    const payload = verifyRefreshToken(refreshToken);
    const user = await User.findById(payload.sub);

    if (!user) {
      return res.status(401).json({ message: "Usuario no encontrado." });
    }

    return res.status(200).json(generateTokens(user));
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return res
        .status(401)
        .json({ message: "Refresh token invalido o expirado." });
    }

    return next(error);
  }
}

module.exports = {
  register,
  login,
  refresh
};
