const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  firstName: { type: String },
  doctor: { type: String },
  gender: { type: String },
  age: { type: Number },
  time: { type: String }, // ❗ better to use String or Date, not Number
  email: { type: String },
  message: { type: String },
});

module.exports = mongoose.model('Appointment', appointmentSchema);
