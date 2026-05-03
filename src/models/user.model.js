const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "El nombre de usuario es obligatorio."],
      unique: true,
      trim: true,
      minlength: [2, "El nombre de usuario debe tener al menos 2 caracteres."],
      maxlength: [30, "El nombre de usuario no puede superar los 30 caracteres."]
    },
    password: {
      type: String,
      required: [true, "La contrasena es obligatoria."],
      minlength: [6, "La contrasena debe tener al menos 6 caracteres."]
    },
    roles: {
      type: [String],
      default: ["user"],
      enum: {
        values: ["user", "admin"],
        message: "Rol invalido. Valores validos: user, admin."
      }
    }
  },
  {
    versionKey: false,
    timestamps: true
  }
);

userSchema.pre("save", async function hashPassword() {
  if (!this.isModified("password")) {
    return;
  }

  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = function comparePassword(plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

userSchema.methods.toJSON = function toJSON() {
  const user = this.toObject();
  delete user.password;
  return user;
};

module.exports = mongoose.model("User", userSchema);
