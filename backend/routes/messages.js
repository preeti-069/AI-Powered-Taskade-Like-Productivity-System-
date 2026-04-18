import express from 'express';
import Message from '../models/Message.js';
import Workspace from '../models/Workspace.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

// @route GET /api/messages/:workspaceId
// @desc Get messages for a workspace
router.get('/:workspaceId', async (req, res) => {
  try {
    const workspace = await Workspace.findById(req.params.workspaceId);
    if (!workspace) return res.status(404).json({ message: 'Workspace not found' });
    
    // Check if user is a member or admin
    const isMember = workspace.members.some(member => member.userId.toString() === req.user.id);
    if (!isMember) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const messages = await Message.find({ workspace: req.params.workspaceId })
      .populate('sender', 'name email profilePhoto')
      .sort({ createdAt: 1 }); // Oldest to newest
    
    // Transform _id to id
    const formatted = messages.map(msg => {
      const obj = msg.toObject();
      obj.id = obj._id;
      return obj;
    });

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
