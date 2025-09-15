const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const reelRoutes = require("./routes/reelRoutes");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then("Reels DB connected")
  .catch(error);

app.use("/reels", reelRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Reels service running on port ${process.env.PORT}`);
});