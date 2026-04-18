import express from 'express';
import Task from '../models/Task.js';
import Notification from '../models/Notification.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply protect middleware to all routes here
router.use(protect);

// @route GET /api/tasks
// @desc Get all tasks for user
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    // Transform _id to id for frontend compatibility
    const formattedTasks = tasks.map(task => {
      const taskObj = task.toObject();
      taskObj.id = taskObj._id;
      if (taskObj.subtasks) {
        taskObj.subtasks = taskObj.subtasks.map(st => {
           st.id = st._id;
           return st;
        });
      }
      return taskObj;
    });
    res.json(formattedTasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route POST /api/tasks
// @desc Create a new task
router.post('/', async (req, res) => {
  try {
    const { title, description, priority, status, deadline, reminderDate, color, subtasks } = req.body;
    
    if (!title) {
      return res.status(400).json({ message: 'Please add a text field' });
    }

    const task = await Task.create({
      user: req.user.id,
      title,
      description,
      priority,
      status,
      deadline,
      reminderDate,
      color,
      subtasks: subtasks || []
    });

    // Create notification
    await Notification.create({
      user: req.user.id,
      message: `You created a new task: "${title}"`
    });

    const taskObj = task.toObject();
    taskObj.id = taskObj._id;
    res.status(201).json(taskObj);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route PUT /api/tasks/:id
// @desc Update task
router.put('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check for user
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    let message = `You updated task: "${updatedTask.title}"`;
    if (task.status !== 'done' && req.body.status === 'done') {
      message = `🎉 You completed task: "${updatedTask.title}"!`;
    }

    // Create notification
    await Notification.create({
      user: req.user.id,
      message
    });

    const taskObj = updatedTask.toObject();
    taskObj.id = taskObj._id;
    res.json(taskObj);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route DELETE /api/tasks/:id
// @desc Delete task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check for user
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await task.deleteOne();
    res.json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route POST /api/tasks/:id/subtasks
// @desc Add a subtask
router.post('/:id/subtasks', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    task.subtasks.push(req.body);
    await task.save();

    const taskObj = task.toObject();
    taskObj.id = taskObj._id;
    res.json(taskObj);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route PUT /api/tasks/:id/subtasks/:subtaskId
// @desc Update a subtask
router.put('/:id/subtasks/:subtaskId', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    const subtask = task.subtasks.id(req.params.subtaskId);
    if (!subtask) {
       return res.status(404).json({ message: 'Subtask not found' });
    }

    // Update fields
    if (req.body.title !== undefined) subtask.title = req.body.title;
    if (req.body.completed !== undefined) subtask.completed = req.body.completed;

    await task.save();

    const taskObj = task.toObject();
    taskObj.id = taskObj._id;
    res.json(taskObj);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route DELETE /api/tasks/:id/subtasks/:subtaskId
// @desc Delete a subtask
router.delete('/:id/subtasks/:subtaskId', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    task.subtasks.pull({ _id: req.params.subtaskId });
    await task.save();

    const taskObj = task.toObject();
    taskObj.id = taskObj._id;
    res.json(taskObj);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
