const jwt = require("jsonwebtoken");

function getEnv(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Falta configurar la variable de entorno ${name}.`);
  }

  return value;
}

function generateTokens(user) {
  const payload = {
    sub: user._id.toString(),
    username: user.username,
    roles: user.roles
  };

  const access = jwt.sign(payload, getEnv("JWT_SECRET"), {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "15m"
  });

  const refresh = jwt.sign(
    { sub: user._id.toString() },
    getEnv("JWT_REFRESH_SECRET"),
    {
      expiresIn: process.env.REFRESH_TOKEN_EXPIRY || "7d"
    }
  );

  return { access, refresh };
}

function verifyAccessToken(token) {
  return jwt.verify(token, getEnv("JWT_SECRET"));
}

function verifyRefreshToken(token) {
  return jwt.verify(token, getEnv("JWT_REFRESH_SECRET"));
}

module.exports = {
  generateTokens,
  verifyAccessToken,
  verifyRefreshToken
};
