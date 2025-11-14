const express = require("express");
const {
  handleAllUsers,
  addUsers,
  getUserDetails,
  handleDeleteUserById,
} = require("../controllers/users");

const router = express.Router();

//REST API
router.get("/", handleAllUsers);

router.post("/", addUsers);

router.route("/:id").get(getUserDetails).delete(handleDeleteUserById);

module.exports = router;
