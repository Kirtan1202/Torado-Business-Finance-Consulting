const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const isBcryptHash = (value) => /^\$2[aby]\$\d{2}\$/.test(value || "");

const adminUserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 180,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
    },
    role: {
      type: String,
      enum: ["super-admin", "editor"],
      default: "editor",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

adminUserSchema.pre("save", async function savePassword(next) {
  if (!this.isModified("password")) {
    next();
    return;
  }

  if (isBcryptHash(this.password)) {
    next();
    return;
  }

  this.password = await bcrypt.hash(this.password, 10);
  next();
});

adminUserSchema.methods.comparePassword = async function comparePassword(candidatePassword) {
  if (!this.password || typeof this.password !== "string") {
    return false;
  }

  if (isBcryptHash(this.password)) {
    return bcrypt.compare(candidatePassword, this.password);
  }

  return candidatePassword === this.password;
};

module.exports = mongoose.model("AdminUser", adminUserSchema);
