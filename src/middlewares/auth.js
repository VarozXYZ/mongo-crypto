const { verifyAccessToken } = require("../utils/jwt");

function authenticate(req, res, next) {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token no proporcionado." });
  }

  const token = header.split(" ")[1];

  try {
    req.user = verifyAccessToken(token);
    return next();
  } catch (_error) {
    return res.status(401).json({ message: "Token invalido o expirado." });
  }
}

function hasRole(...requiredRoles) {
  return (req, res, next) => {
    const roles = req.user?.roles || [];

    if (!requiredRoles.some((role) => roles.includes(role))) {
      return res
        .status(403)
        .json({ message: "No tienes permisos suficientes." });
    }

    return next();
  };
}

module.exports = {
  authenticate,
  hasRole
};
