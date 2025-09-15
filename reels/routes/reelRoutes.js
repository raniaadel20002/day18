const express = require("express");
const router = express.Router();

const {getall} = require("../controllers/getall");
const {getbykey} = require("../controllers/getbykey");
const {addreels} = require("../controllers/addreels");

router.get("/", getall);
router.get("/:key", getbykey);
router.post("/", addreels);

module.exports = {router};