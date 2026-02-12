const mongoose = require("mongoose");

const arbitragePairSchema = new mongoose.Schema(
  {
    token: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Token",
      required: [true, "El token asociado al par de arbitraje es obligatorio."]
    },
    buyExchange: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exchange",
      required: [
        true,
        "El exchange de compra asociado al par de arbitraje es obligatorio."
      ]
    },
    sellExchange: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exchange",
      required: [
        true,
        "El exchange de venta asociado al par de arbitraje es obligatorio."
      ]
    },
    pairLabel: {
      type: String,
      required: [true, "La etiqueta del par de arbitraje es obligatoria."],
      trim: true,
      minlength: [7, "La etiqueta del par debe tener al menos 7 caracteres."],
      maxlength: [25, "La etiqueta del par no puede superar los 25 caracteres."],
      match: [/^[A-Z0-9]{2,12}\/[A-Z0-9]{2,12}$/, "Formato de par invalido. Usa BASE/COTIZACION, por ejemplo BTC/USDT."]
    },
    mode: {
      type: String,
      required: [true, "El modo de arbitraje es obligatorio."],
      enum: {
        values: ["SPOT", "FUTURES"],
        message: "Modo invalido. Valores validos: SPOT, FUTURES."
      }
    },
    status: {
      type: String,
      default: "OPEN",
      enum: {
        values: ["OPEN", "CLOSED", "PAUSED"],
        message: "Estado invalido. Valores validos: OPEN, CLOSED, PAUSED."
      }
    },
    spreadPercentage: {
      type: Number,
      required: [true, "El spread porcentual es obligatorio."],
      min: [0, "El spread porcentual no puede ser menor a 0."],
      max: [100, "El spread porcentual no puede ser mayor a 100."]
    },
    minVolumeUsd: {
      type: Number,
      default: 100,
      min: [0, "El volumen minimo no puede ser menor a 0."]
    },
    maxExecutionTimeMs: {
      type: Number,
      default: 5000,
      min: [100, "El tiempo maximo de ejecucion debe ser al menos 100 ms."],
      max: [120000, "El tiempo maximo de ejecucion no puede superar 120000 ms."]
    },
    isEnabled: {
      type: Boolean,
      default: true
    },
    lastScannedAt: {
      type: Date,
      default: Date.now
    },
    validUntil: {
      type: Date,
      required: [true, "La fecha de vigencia del par es obligatoria."]
    }
  },
  {
    versionKey: false,
    timestamps: true
  }
);

arbitragePairSchema.path("validUntil").validate(
  function validateValidUntil(value) {
    if (!value || !this.lastScannedAt) {
      return true;
    }
    return value > this.lastScannedAt;
  },
  "La fecha validUntil debe ser posterior a lastScannedAt."
);

module.exports = mongoose.model("ArbitragePair", arbitragePairSchema);
