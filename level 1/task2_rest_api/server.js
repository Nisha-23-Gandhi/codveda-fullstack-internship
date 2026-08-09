const express = require("express");
require("./db");
const Student = require("./models/Student");

const app = express();

app.use(express.json());

const PORT = 3000;

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Student Management API");
});

// About Route
app.get("/about", (req, res) => {
    res.send("This API is created by Nisha Gandhi");
});

// Contact Route
app.get("/contact", (req, res) => {
    res.send("Email: nisha@example.com");
});

// =======================
// GET ALL STUDENTS
// =======================
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// =======================
// GET STUDENT BY ID
// =======================
app.get("/students/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(student);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// =======================
// ADD STUDENT
// =======================
app.post("/students", async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: "Student added successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// =======================
// UPDATE STUDENT
// =======================
app.put("/students/:id", async (req, res) => {
    try {

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// =======================
// DELETE STUDENT
// =======================
app.delete("/students/:id", async (req, res) => {
    try {

        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});