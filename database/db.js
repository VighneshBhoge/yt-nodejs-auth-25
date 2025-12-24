const mongoose = require("mongoose");

const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
  } catch (err) {
    console.error("Error connecting to the database", err);
    process.exit(1);
  }
};

module.exports = connectToDB;
