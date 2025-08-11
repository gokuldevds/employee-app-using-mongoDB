const mongoose = require('mongoose')
const empSchema = new mongoose.Schema({
    name: { type: String, required: true },
    designation: String,
    location: String, 
    salary: Number
});
module.exports = mongoose.model('employees', empSchema)