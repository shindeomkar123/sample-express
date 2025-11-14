const User = require("../models/user");

async function handleAllUsers(req, res) {
  try {
    const users = await User.find({});
    return res.status(200).json(users);
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "failed to fetch users" });
  }
}

async function addUsers(req, res) {
  const { firstName, lastName, email, gender, jobTitle } = req.body;
  try {
    const result = await User.create({
      firstName,
      lastName,
      gender,
      jobTitle,
      email,
    });
    return res.status(201).json({ message: "Success", id: result._id });
  } catch (error) {
    return res.status(500).json({ success: false, message: error });
  }
}

async function getUserDetails(req, res) {
  try {
    const user = await User.findById(req.param.id);
    if (!user) return res.status(404).json({ error: "User not found" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error });
  }
}

async function handleDeleteUserById(req, res) {
  try {
    const user = await User.findOneAndDelete(req.params.id);
    return res.json({ message: "User deleted" });
  } catch (error) {}
}

module.exports = {
  handleAllUsers,
  addUsers,
  getUserDetails,
  handleDeleteUserById,
};
