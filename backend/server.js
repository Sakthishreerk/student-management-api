
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Student = require('./models/Student');
const Teacher = require('./models/Teacher');
const Course = require('./models/Course');
const Department = require('./models/Department');

const app = express();

app.use(cors());
app.use(express.json());

const dns = require('dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

// Home route
app.get('/', (req, res) => {
    res.send('Hello, World!');
});

// CREATE - Student
app.post('/students', async (req, res) => {
    const data = await Student.create(req.body);
    res.send(data);
});

// READ - Student
app.get('/students', async (req, res) => {
    const data = await Student.find();
    res.send(data);
});

// UPDATE - Student
app.put('/students/:id', async (req, res) => {
    const data = await Student.findByIdAndUpdate(
        req.params.id, req.body, { new: true }
    );
    res.send(data);
});

// DELETE - Student
app.delete('/students/:id', async (req, res) => {
    const data = await Student.findByIdAndDelete(req.params.id);
    res.send(data);
});

// CREATE - Teacher
app.post('/teachers', async (req, res) => {
    const data = await Teacher.create(req.body);
    res.send(data);
});

// READ - Teacher
app.get('/teachers', async (req, res) => {
    const data = await Teacher.find();
    res.send(data);
});

// CREATE - Course
app.post('/courses', async (req, res) => {
    const data = await Course.create(req.body);
    res.send(data);
});

// READ - Course
app.get('/courses', async (req, res) => {
    const data = await Course.find();
    res.send(data);
});

// CREATE - Department
app.post('/departments', async (req, res) => {
    const data = await Department.create(req.body);
    res.send(data);
});

// READ - Department
app.get('/departments', async (req, res) => {
    const data = await Department.find();
    res.send(data);
});

// MongoDB connection
mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log('Connected to MongoDB');

        app.listen(3000, () => {
            console.log('Server running on port 3000');
        });
    })
    .catch((error) => {
        console.error('MongoDB connection error:', error);
    });
