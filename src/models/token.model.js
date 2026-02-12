const mongoose = require("mongoose");

const tokenSchema = new mongoose.Schema(
  {
    symbol: {
      type: String,
      required: [true, "El simbolo del token es obligatorio."],
      uppercase: true,
      trim: true,
      minlength: [2, "El simbolo debe tener al menos 2 caracteres."],
      maxlength: [12, "El simbolo no puede superar los 12 caracteres."],
      match: [
        /^[A-Z0-9]+$/,
        "El simbolo solo puede contener letras mayusculas y numeros."
      ]
    },
    name: {
      type: String,
      required: [true, "El nombre del token es obligatorio."],
      trim: true,
      minlength: [2, "El nombre debe tener al menos 2 caracteres."],
      maxlength: [60, "El nombre no puede superar los 60 caracteres."]
    },
    blockchain: {
      type: String,
      required: [true, "La blockchain del token es obligatoria."],
      enum: {
        values: [
          "Ethereum",
          "Solana",
          "BSC",
          "Polygon",
          "Arbitrum",
          "Other"
        ],
        message: "Blockchain invalida. Usa una blockchain permitida."
      }
    },
    riskLevel: {
      type: String,
      default: "MEDIUM",
      enum: {
        values: ["LOW", "MEDIUM", "HIGH"],
        message: "Risk level invalido. Valores validos: LOW, MEDIUM, HIGH."
      }
    },
    decimals: {
      type: Number,
      required: [true, "El numero de decimales del token es obligatorio."],
      min: [0, "Los decimales no pueden ser menores a 0."],
      max: [30, "Los decimales no pueden ser mayores a 30."]
    },
    isStablecoin: {
      type: Boolean,
      default: false
    },
    isActive: {
      type: Boolean,
      default: true
    },
    launchDate: {
      type: Date,
      default: Date.now
    }
  },
  {
    versionKey: false,
    timestamps: true
  }
);

module.exports = mongoose.model("Token", tokenSchema);
