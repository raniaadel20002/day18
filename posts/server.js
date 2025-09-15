const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Router = require("./routes/postRoutes");


const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then("Posts DB connected")
  .catch(error);

app.use("/posts", Router);

app.listen(process.env.PORT, () => {
  console.log(`Posts service running on port ${process.env.PORT}`);
});