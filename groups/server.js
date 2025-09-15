const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const groupRoutes = require("./routes/groupRoutes");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then("Groups DB connected")
  .catch(error);

app.use("/groups", groupRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Groups service running on port ${process.env.PORT}`);
});