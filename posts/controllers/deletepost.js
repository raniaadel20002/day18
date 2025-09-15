const {post} = require("../models/Posts");

const deletePost = async (req, res) => {
    try {
        const deletedPost = await post.findByIdAndDelete(req.params.id);
        res.json(deletedPost);
    } catch (err) {
        res.status(500).json({ error });
    }
};

module.exports = {deletePost};