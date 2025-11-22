const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
  name: String,
  email: { type: String, unique: true, sparse: true },
  passwordHash: String,
  role: { type: String, enum: ['teacher', 'admin'], default: 'teacher' },
  phone: String,
  expoPushToken: String
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
