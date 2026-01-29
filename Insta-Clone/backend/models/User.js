const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      lowercase: true,
      trim: true,
      unique: true,
      sparse: true
    },

    phone: {
      type: String,
      unique: true,
      sparse: true
    },

    username: {
      type: String,
      lowercase: true,
      trim: true,
      unique: true,
      required: true,
      index: true
    },

    password: {
      type: String
    },

    fullName: {
      type: String,
      trim: true
    },

    dateOfBirth: {
      day: Number,
      month: Number,
      year: Number
    },

    signupStep: {
      type: String,
      enum: [
        "CONTACT_SUBMITTED",
        "CONTACT_VERIFIED",
        "PASSWORD_CREATED",
        "PROFILE_COMPLETED",
        "USERNAME_SET",
        "ACTIVE"
      ],
      default: "CONTACT_SUBMITTED"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("users", UserSchema);
