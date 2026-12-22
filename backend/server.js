
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const dns = require('dns');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

const allowedOrigins = [
    'http://localhost:5173',
    'https://student-management-api-fjat.netlify.app'
];

app.use(cors({
    origin: allowedOrigins
}));

dns.setServers(['8.8.8.8', '8.8.4.4']);

// Create uploads folder
const uploadPath = path.join(__dirname, 'uploads');

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

// Serve uploaded profile pictures
app.use('/uploads', express.static(uploadPath));

// Import Routes
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoute');
const departmentRoutes = require('./routes/departmentRoute');
const courseRoutes = require('./routes/courseRoute');
const teacherRoutes = require('./routes/teacherRoute');

// API Routes
app.use('/api/auth', authRoutes);

app.use('/api/students', studentRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/teachers', teacherRoutes);

// Default Route
app.get('/', (req, res) => {
    res.send('Student Management API is running');
});

// Error Handling
app.use((err, req, res, next) => {
    console.log(err.message);

    res.status(400).json({
        message: err.message
    });
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully');

        app.listen(process.env.PORT || 3001, () => {
            console.log(
                `Server running on port ${process.env.PORT || 3001}`
            );
        });
    })
    .catch((error) => {
        console.log('MongoDB Connection Error:', error.message);
    });
