const {user} = require("../models/User");
const {post} = require("../models/Posts");

const addPost = async (req, res) => {
    try{
        const {title, contant} = req.body;
        await user.findById(req.user.id);
        const newPost = new post({title, contant});
        await newPost.save();
        res.json(newPost);
    }catch(err){
        res.status(500).json({error});
    }
}

module.exports = {addPost};