const mongoose = require("mongoose");

const exchangeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "El nombre del exchange es obligatorio."],
      trim: true,
      minlength: [3, "El nombre debe tener al menos 3 caracteres."],
      maxlength: [50, "El nombre no puede superar los 50 caracteres."]
    },
    country: {
      type: String,
      required: [true, "El pais del exchange es obligatorio."],
      trim: true,
      minlength: [2, "El pais debe tener al menos 2 caracteres."],
      maxlength: [56, "El pais no puede superar los 56 caracteres."]
    },
    exchangeType: {
      type: String,
      required: [true, "El tipo de exchange es obligatorio."],
      enum: {
        values: ["CEX", "DEX", "HYBRID"],
        message: "Tipo de exchange invalido. Valores validos: CEX, DEX, HYBRID."
      }
    },
    status: {
      type: String,
      default: "ACTIVE",
      enum: {
        values: ["ACTIVE", "MAINTENANCE", "DELISTED"],
        message: "Estado invalido. Valores validos: ACTIVE, MAINTENANCE, DELISTED."
      }
    },
    makerFee: {
      type: Number,
      required: [true, "La comision maker es obligatoria."],
      min: [0, "La comision maker no puede ser menor a 0."],
      max: [5, "La comision maker no puede ser mayor a 5."]
    },
    takerFee: {
      type: Number,
      required: [true, "La comision taker es obligatoria."],
      min: [0, "La comision taker no puede ser menor a 0."],
      max: [5, "La comision taker no puede ser mayor a 5."]
    },
    trustScore: {
      type: Number,
      default: 50,
      min: [0, "El trust score no puede ser menor a 0."],
      max: [100, "El trust score no puede ser mayor a 100."]
    },
    supportsMargin: {
      type: Boolean,
      default: false
    },
    listedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    versionKey: false,
    timestamps: true
  }
);

module.exports = mongoose.model("Exchange", exchangeSchema);
