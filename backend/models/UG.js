const mongoose = require("mongoose");

const UGScheme = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    course: String
});

module.exports = mongoose.model("UG", UGScheme);