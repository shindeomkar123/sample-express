const { getUser } = require("../service/auth");

function restrictTologin(req, res, next) {
  const userUid = req.cookie.uid;
  if (!userUid) return res.redirect("/");
  const user = getUser(userUid);
  if (!user) return res.redirect("/");
  req.user = user;
  next();
}

module.exports = {
  restrictTologin,
};
