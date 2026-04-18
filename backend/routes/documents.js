import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import Document from '../models/Document.js';
import Workspace from '../models/Workspace.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = 'uploads/';
    if (!fs.existsSync(dir)){
        fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  }
});

const upload = multer({ storage: storage });

router.use(protect);

// @route POST /api/documents/upload
// @desc Upload a document
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const { workspaceId } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // Verify workspace access
    const workspace = await Workspace.findById(workspaceId);
    if (!workspace) return res.status(404).json({ message: 'Workspace not found' });
    
    const isMember = workspace.members.some(m => m.toString() === req.user.id);
    if (!isMember) return res.status(403).json({ message: 'Not authorized' });

    const newDoc = await Document.create({
      workspace: workspaceId,
      uploader: req.user.id,
      originalName: req.file.originalname,
      filename: req.file.filename,
      size: req.file.size,
      mimeType: req.file.mimetype
    });

    const populatedDoc = await newDoc.populate('uploader', 'name email profilePhoto');
    
    const obj = populatedDoc.toObject();
    obj.id = obj._id;

    res.status(201).json(obj);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route GET /api/documents/workspace/:workspaceId
// @desc Get all documents for a workspace
router.get('/workspace/:workspaceId', async (req, res) => {
  try {
    const workspace = await Workspace.findById(req.params.workspaceId);
    if (!workspace) return res.status(404).json({ message: 'Workspace not found' });
    
    const isMember = workspace.members.some(m => m.toString() === req.user.id);
    if (!isMember) return res.status(403).json({ message: 'Not authorized' });

    const docs = await Document.find({ workspace: req.params.workspaceId })
      .populate('uploader', 'name email profilePhoto')
      .sort({ createdAt: -1 });
    
    const formatted = docs.map(doc => {
      const obj = doc.toObject();
      obj.id = obj._id;
      return obj;
    });

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route DELETE /api/documents/:id
// @desc Delete a document
router.delete('/:id', async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);
    if (!document) return res.status(404).json({ message: 'Document not found' });

    // Verify workspace access
    const workspace = await Workspace.findById(document.workspace);
    const isMember = workspace.members.some(m => m.toString() === req.user.id);
    if (!isMember) return res.status(403).json({ message: 'Not authorized' });

    // Only uploader or workspace admin can delete
    const isUploader = document.uploader.toString() === req.user.id;
    const isAdmin = workspace.admin.toString() === req.user.id;

    if (!isUploader && !isAdmin) {
      return res.status(403).json({ message: 'Not authorized to delete this document' });
    }

    // Remove from disk
    const filePath = path.join('uploads', document.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await Document.findByIdAndDelete(req.params.id);

    res.json({ message: 'Document removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
