const {post} = require("../models/Posts");

const  getPost = async (req, res) => {
    try {
        const posts = await post.find();
        res.json(posts);
    } catch (err) {
        res.status(500).json({ error });
    }
};

module.exports = { getPost };