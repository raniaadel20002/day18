const moongoose = require("mongoose");

const reelsSchema = new moongoose.Schema({
    title: {
        type: String,
        required: true
    },
    contant: {
        type: String,
        required: true
    },
    key: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
});

const reels = moongoose.model("Reels", reelsSchema);

module.exports = {reels};