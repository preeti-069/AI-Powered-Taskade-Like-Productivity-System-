import mongoose from 'mongoose';

const subtaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false }
});

const taskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  status: { type: String, enum: ['todo', 'in-progress', 'done'], default: 'todo' },
  deadline: { type: Date },
  reminderDate: { type: Date },
  color: { type: String, default: '#0d9488' }, // Teal 600 default
  subtasks: [subtaskSchema]
}, { timestamps: true });

const Task = mongoose.model('Task', taskSchema);
export default Task;
