

const  sendOtp = async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000); 
  console.log(`OTP for ${email}: ${otp}`);
  res.json({ message: `OTP sent` });
}

const verifyOtp = async(req, res) => {
  res.json({ message: "OTP verified successfully" });
}

module.exports = { sendOtp, verifyOtp };

