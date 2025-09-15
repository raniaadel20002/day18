const express = require("express");
const router = express.Router();
const {login} = require("../controllers/logincont");
const {register} = require("../controllers/registercont");
const {sendOtp, verifyOtp} = require("../controllers/otpcont");
const {passwordController} = require("../controllers/newPasscont");


router.post("/login", login);
router.post("/register", register);
router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);
router.post("/new-password", passwordController);

module.exports = {router};