const mongoose = require("mongoose");

async function connectDB() {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    throw new Error(
      "No se encontro MONGODB_URI. Configura la variable en tu archivo .env."
    );
  }

  await mongoose.connect(mongoURI);
  console.log("MongoDB conectado correctamente.");
}

module.exports = connectDB;
