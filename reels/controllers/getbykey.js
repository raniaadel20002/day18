const {reels} = require("../models/reels");

const getReelsByKey = async (req, res) => {
    try {
        const reel = await reels(req.params.key);
        res.status(200).json(reel);
    } catch (error) {
        res.status(400).json({error});
    }
}

module.exports = {getReelsByKey};