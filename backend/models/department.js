
const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
    departmentName: String,
    HOD: String
});

module.exports = mongoose.model('Department', departmentSchema);
