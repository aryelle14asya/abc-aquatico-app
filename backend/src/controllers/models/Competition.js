const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const CompetitionSchema = new Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  description: { type: String },
  imageUrl: { type: String },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Competition', CompetitionSchema);
