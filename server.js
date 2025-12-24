require("dotenv").config();
const express = require("express");
const connectToDB = require("./database/db");
const authRoutes = require("./routes/auth-routes");
const homeRoutes = require("./routes/home-routes");
const adminRoutes = require("./routes/admin-routes");
const uploadimageRoutes = require("./routes/images-routes");

connectToDB();
//const mongoose = require('mongoose');
//const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/home", homeRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/images", uploadimageRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
