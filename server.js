const express = require("express"); 
const cors = require("cors");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");

const UGAdmission = require("./models/UGAdmission");

require("dotenv").config();

const app = express();

// CORS
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// File storage using multer
const storage = multer.diskStorage({
    destination: path.join(__dirname, "uploads"),
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});
const upload = multer({ storage });

// UG FORM ROUTE
app.post("/ug", upload.single("document"), async (req, res) => {
    try {
        const newUG = new UGAdmission({
            fullName: req.body.fullName,
            email: req.body.email,
            phone: req.body.phone,
            dob: req.body.dob,
            course: req.body.course,
            gender: req.body.gender,
            address: req.body.address,
            document: req.file ? req.file.filename : null
        });

        await newUG.save();

        res.json({ message: "UG Application submitted successfully!" });
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Error submitting form" });
    }
});

// PORT for Render deployment
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});