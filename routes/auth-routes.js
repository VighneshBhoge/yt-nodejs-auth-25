const express = require("express");
const { registerUser, loginuser } = require("../controllers/auth-controller");

const router = express.Router();

//all routes are related to authentication and
router.post("/register", registerUser);
router.post("/login", loginuser);

module.exports = router;
