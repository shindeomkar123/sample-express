const express = require("express");
const {
  handleUserSignUp,
  handleUserLogin,
} = require("../controllers/loginUser");

const router = express.Router();

router.post("/", handleUserLogin);
router.post("/signup", handleUserSignUp);

module.exports = router;
