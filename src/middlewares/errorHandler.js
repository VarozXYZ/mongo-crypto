function errorHandler(err, _req, res, _next) {
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((validationError) => ({
      field: validationError.path,
      message: validationError.message
    }));

    return res.status(400).json({
      message: "Error de validacion en los datos enviados.",
      errors
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      message: `El valor enviado para ${err.path} no es valido.`
    });
  }

  if (err.code === 11000) {
    const duplicatedFields = Object.keys(err.keyValue || {});
    return res.status(400).json({
      message: `Ya existe un registro con el mismo valor en: ${duplicatedFields.join(
        ", "
      )}.`
    });
  }

  if (err.statusCode) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  return res.status(500).json({
    message: "Error interno del servidor."
  });
}

module.exports = errorHandler;
