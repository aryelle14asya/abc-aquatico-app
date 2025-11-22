const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const NotificationSchema = new Schema({
  title: String,
  message: String,
  imageUrl: String,
  date: Date,
  isScheduled: { type: Boolean, default: false },
  scheduledAt: Date,
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Notification', NotificationSchema);
