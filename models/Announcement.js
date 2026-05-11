const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  postedBy: { type: String, required: true },
  batches: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Batch' }], // empty array means visible to all
  tutors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Tutor' }], // empty array means visible to all tutors
  date: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Announcement', announcementSchema);
