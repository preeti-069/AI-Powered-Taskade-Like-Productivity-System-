import express from 'express';
import Workspace from '../models/Workspace.js';
import User from '../models/User.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

// @route GET /api/workspaces/my-workspaces
router.get('/my-workspaces', async (req, res) => {
  try {
    const workspaces = await Workspace.find({ members: req.user.id })
      .populate('admin', 'name email profilePhoto')
      .populate('members', 'name email profilePhoto')
      .sort({ createdAt: -1 });
    
    // Transform _id to id
    const formatted = workspaces.map(ws => {
      const obj = ws.toObject();
      obj.id = obj._id;
      return obj;
    });

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route POST /api/workspaces/create
// @desc Create a new workspace
router.post('/create', async (req, res) => {
  try {
    const { name, passcode } = req.body;

    if (!name || !passcode) {
      return res.status(400).json({ message: 'Name and passcode are required' });
    }

    const workspace = await Workspace.create({
      name,
      passcode,
      admin: req.user.id,
      members: [req.user.id]
    });

    res.status(201).json(workspace);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route POST /api/workspaces/join
// @desc Join an existing workspace using a passcode
router.post('/join', async (req, res) => {
  try {
    const { passcode } = req.body;

    if (!passcode) {
      return res.status(400).json({ message: 'Passcode is required' });
    }

    const workspace = await Workspace.findOne({ passcode });

    if (!workspace) {
      return res.status(404).json({ message: 'Invalid passcode' });
    }

    // Check if already a member
    if (workspace.members.includes(req.user.id)) {
      return res.status(400).json({ message: 'You are already a member of this workspace' });
    }

    workspace.members.push(req.user.id);
    await workspace.save();

    res.json(workspace);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
