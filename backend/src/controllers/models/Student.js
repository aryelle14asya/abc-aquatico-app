const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Attendance = require('../models/Attendance');


const StudentSchema = new Schema({
  fullName: String,
  dob: Date,
  age: Number,
  phone: String,
  responsibleName: String,
  responsiblePhone: String,
  address: String,
  city: String,
  plan: {
    days: [String], // ex: ['Mon', 'Wed']
    time: String,
    price: Number
  },
  status: { type: String, default: 'active' },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true});

module.exports = mongoose.model('Student', StudentSchema);
