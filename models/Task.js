
// models/Task.js
const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  status: { 
    type: String, 
    enum: ['TODO', 'IN_PROGRESS', 'DONE'], 
    default: 'TODO' 
  },
  createdAt: { type: Date, default: Date.now }
});

// Prevent Mongoose from compiling the model multiple times in a serverless environment
module.exports = mongoose.models.Task || mongoose.model('Task', TaskSchema);