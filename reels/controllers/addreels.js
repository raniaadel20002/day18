const {reels} = require("../models/reels");

const addReels = async (req, res) => {
    try {
        const reel = await reels.create(req.body);
        res.status(200).json(reel);
    } catch (error) {
        res.status(400).json({error});
    }
}

module.exports = {addReels};