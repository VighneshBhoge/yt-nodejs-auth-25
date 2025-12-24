const Image = require("../models/image");
const { uploadToCloudinary } = require("../helpers/cloudinaryHelper");
const fs = require("fs");

const uploadImageController = async (req, res) => {
  try {
    //check if file is missing in req obj
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image file is missing",
      });
    }
    const { url, publicId } = await uploadToCloudinary(req.file.path);

    const newlyuploadedImage = new Image({
      url,
      publicId,
      uploadedBy: req.userInfo.userId,
    });

    await newlyuploadedImage.save();

    //remove the file from local uploads folder after uploading to cloudinary
    fs.unlinkSync(req.file.path);

    res.status(201).json({
      success: true,
      message: "Image uploaded successfully",
      image: newlyuploadedImage,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "some error occured!please try again",
    });
  }
};

const fetchImagesController = async (req, res) => {
  try {
    const images = await Image.find({});
    if (images) {
      res.status(200).json({
        success: true,
        data: images,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "some error occured!please try again",
    });
  }
};

module.exports = {
  uploadImageController,
  fetchImagesController,
};
