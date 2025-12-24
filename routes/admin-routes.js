const express = require("express");
const authmiddlware = require("../middleware/auth-middleware");
const adminMiddleware = require("../middleware/admin-middleware");

const router = express.Router();

//

router.get("/welcome", authmiddlware, adminMiddleware, (req, res) => {
  res.json({
    message: "welcome to the admin page",
  });
});
module.exports = router;
