const { user } = require("../models/user");
const { group } = require("../models/Group");

const getbyid = async (req, res) => {
    try {
        const { id } = req.params;
        const users = await user.findById(id);

        if (!users) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user);

        const groups = await group.find();
        res.status(200).json(groups);

    } catch (err) {
        res.status(500).json({ error });
    }
};

module.exports = { getbyid };