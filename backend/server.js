const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const UG = require("./models/UG");

const app = express();
app.use(cors());

// Multer setup (for file upload)
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage: storage });

// Connect MongoDB
mongoose.connect("mongodb://localhost:27017/collegeDB")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

// POST route (correct one)
app.post("/submitUG", upload.single("document"), async (req, res) => {
    try {
        const data = new UG({
            fullName: req.body.fullName,
            email: req.body.email,
            phone: req.body.phone,
            dob: req.body.dob,
            course: req.body.course,
            gender: req.body.gender,
            address: req.body.address,
            documentPath: req.file ? req.file.path : null
        });

        await data.save();
        res.json({ message: "UG registered successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Something went wrong" });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});