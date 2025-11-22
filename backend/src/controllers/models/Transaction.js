const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TransactionSchema = new Schema({
  student: { type: Schema.Types.ObjectId, ref: 'Student' },
  amount: Number,
  date: Date,
  category: String,
  method: String, // 'pix', 'cash', 'card'
  note: String,
  proofUrl: String,
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);
