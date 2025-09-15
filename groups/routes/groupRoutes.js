const express = require("express");
const router = express.Router();
const {createGroup} = require("../controllers/create");
const {getbyid} = require("../controllers/getbyid");
const {addPost} = require("../controllers/addpost");


router.get("/", getbyid);
router.post("/", createGroup);
router.post("/addpost", addPost);

module.exports = {router};