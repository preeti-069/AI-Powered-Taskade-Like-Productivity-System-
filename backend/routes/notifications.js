import express from 'express';
import Notification from '../models/Notification.js';
import Task from '../models/Task.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

// @route GET /api/notifications
// @desc Get all notifications for user
router.get('/', async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user.id }).sort({ createdAt: -1 });
    // Transform _id to id
    const formatted = notifications.map(notif => {
      const obj = notif.toObject();
      obj.id = obj._id;
      return obj;
    });
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route GET /api/notifications/check-deadlines
// @desc Check for upcoming and delayed tasks
router.get('/check-deadlines', async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id, status: { $ne: 'done' } });
    const now = new Date();
    const twentyFourHoursFromNow = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    for (const task of tasks) {
      if (!task.deadline) continue;

      const deadline = new Date(task.deadline);
      let message = null;

      if (deadline < now) {
        message = `⚠️ Task delayed: "${task.title}" was due on ${deadline.toLocaleDateString()}`;
      } else if (deadline <= twentyFourHoursFromNow) {
        message = `⏰ Due date near: "${task.title}" is due soon!`;
      }

      if (message) {
        const existing = await Notification.findOne({
          user: req.user.id,
          message: message,
          createdAt: { $gte: new Date(now.getTime() - 24 * 60 * 60 * 1000) }
        });

        if (!existing) {
          await Notification.create({ user: req.user.id, message });
        }
      }
    }

    res.json({ message: 'Checked deadlines' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route PUT /api/notifications/:id/read
// @desc Mark a notification as read
router.put('/:id/read', async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    if (notification.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    notification.read = true;
    await notification.save();

    const obj = notification.toObject();
    obj.id = obj._id;
    res.json(obj);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route PUT /api/notifications/read-all
// @desc Mark all notifications as read
router.put('/read-all', async (req, res) => {
  try {
    await Notification.updateMany(
      { user: req.user.id, read: false },
      { $set: { read: true } }
    );
    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
