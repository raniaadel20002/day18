const moongoose = require("mongoose");

const groupSchema = new moongoose.Schema({
    name: {
        type: String,
        required: true
    },
    members: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
})

const Group = moongoose.model("Group", groupSchema);

module.exports = {group};