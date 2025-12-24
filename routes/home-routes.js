const express = require("express");
const authmiddlware = require("../middleware/auth-middleware");
const router = express.Router();

router.get("/welcome", authmiddlware, (req, res) => {
  const { username, userId, role } = req.userInfo;
  res.json({
    message: "welcome to the home page",
    user: {
      _id: userId,
      username,
      role,
    },
  });
});

module.exports = router;
