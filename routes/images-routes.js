const express = require("express");
const authmiddlware = require("../middleware/auth-middleware");
const adminMiddleware = require("../middleware/admin-middleware");
const uploadMiddleware = require("../middleware/upload-middleware");
const {
  uploadImageController,
  fetchImagesController,
} = require("../controllers/image_controller");
const router = express.Router();

//upload the image
// debug types
// console.log('auth', typeof authmiddlware, 'admin', typeof adminMiddleware, 'upload', typeof uploadMiddleware, 'single', typeof uploadMiddleware?.single, 'ctrl', typeof uploadImageController);
router.post(
  "/upload",
  authmiddlware,
  adminMiddleware,
  uploadMiddleware.single("image"),
  uploadImageController
); //, (req, res) => {

//to get all the images
router.get("/get", fetchImagesController);

module.exports = router;
