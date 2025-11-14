const mongoose = require("mongoose");

const user = new mongoose.Schema(
  {
    username: { type: String, required: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

const LoginUser = mongoose.model("loginUser", user);

module.exports = LoginUser;
