const express = require("express");
const router = express.Router();
const {getPost} = require("../controllers/getpostCont");
const {addPost} = require("../controllers/addpostCont");
const {deletePost} = require("../controllers/deletepost");

router.get("/", getPost);
router.post("/", addPost);
router.delete("/:id", deletePost);

module.exports = {router};