const LoginUser = require("../models/loginUser");
const { v4: uuidv4 } = require("uuid");
const { setUser } = require("../service/auth");

async function handleUserSignUp(req, res) {
  try {
    const { username, email, password } = req.body;
    await LoginUser.create({
      username,
      email,
      password,
    });
    return res.redirect("/");
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
}

async function handleUserLogin(req, res) {
  const { username, password } = req.body;
  const user = await LoginUser.findOne({ username, password });
  if (!user) {
    return res.redirect("/", { error: "Invalid username or password" });
  }
  const sessionId = uuidv4();
  setUser(sessionId, user);
  res.cookie("uid", sessionId);
  return res.redirect("/home");
}

module.exports = {
  handleUserSignUp,
  handleUserLogin,
};
