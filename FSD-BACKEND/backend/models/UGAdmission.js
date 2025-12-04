const mongoose = require("mongoose");

const ugSchema = new mongoose.Schema({
    fullName: String,
    email: String,
    phone: String,
    dob: String,
    course: String,
    gender: String,
    address: String,
    document: String,  // file path
});

module.exports = mongoose.model("UGAdmission", ugSchema);