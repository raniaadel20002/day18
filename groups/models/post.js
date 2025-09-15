const moongoose = require("mongoose");

const postSchema = new moongoose.Schema({
    title: {
        type: String,
        required: true
    },
    contant: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
});

const post = moongoose.model("Post", postSchema);

module.exports = {post};