const moongoose = require("mongoose");

const userSchema = new moongoose.Schema({
    id: {
        type: String,
        required: true 
    },
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
});

const User = moongoose.model("User", userSchema);

module.exports = {User};