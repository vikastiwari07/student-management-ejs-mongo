const express = require('express');
const connectDB = require('./config/db');
const Student = require('./models/studentSchema');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

connectDB();

app.get('/addStudent', (req, res) => {
    res.render('addStudent');
});

app.post('/addStudent', async (req, res) => {
    try {
        const { name, email, course } = req.body;

        const newStudent = new Student({
            name,
            email,
            course
        });

        await newStudent.save();

        res.send("Student added successfully");
    } catch (err) {
        res.status(500).send("Error saving student");
    }
});

app.get('/allStudents', async (req, res) => {
    try {
        const students = await Student.find();      
        res.render('allStudents', { students });
    } catch (err) {
        res.status(500).send("Error retrieving students");
    }
});

app.get('/delete/:id', async (req, res) => {
    try {
        const { id } = req.params;

        await Student.findByIdAndDelete(id);

        res.redirect('/viewAll');
        
    } catch (err) {
        res.send("Error deleting student");
    }
});

app.listen(8080, () => {
    console.log('Server listening at port 8080');
});