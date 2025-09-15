const User = require("../models/User");
const bcrypt = require("bcryptjs");

const passwordController = async (req, res) => {
    try {
        const { email, newPassword } = req.body;
        const hashed = await bcrypt.hash(newPassword, 10);

        const user = await User.findOneAndUpdate(
            { email },
            { password: hashed },
            { new: true }
        );

        if (!user) return res.status(404).json({ error: "User not found" });

        res.json({ message: "Password updated successfully" });
    } catch (err) {
        res.status(500).json({error});
    }
}

module.exports = { passwordController };
