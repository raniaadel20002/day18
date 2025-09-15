const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const router= require("./routes/auth");

const app = express();
app.use(express.json());

app.use("./routes/auth", router);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Auth DB Connected"))
  .catch(console.log(error));


app.listen(process.env.PORT, () => {
  console.log(` Auth service running on port ${process.env.PORT}`);
});