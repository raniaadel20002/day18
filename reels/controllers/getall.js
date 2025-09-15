const {reels} = require("../models/reels");

const getAllReels = async (req, res) => {
    try {
        const reel = await reels.find();
        res.status(200).json(reel);
    } catch (error) {
        res.status(400).json({error});
    }
}

module.exports = {getAllReels};