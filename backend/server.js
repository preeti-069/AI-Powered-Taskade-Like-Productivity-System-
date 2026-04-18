import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';
import { Server } from 'socket.io';

import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';
import notificationRoutes from './routes/notifications.js';
import workspaceRoutes from './routes/workspaces.js';
import messageRoutes from './routes/messages.js';
import documentRoutes from './routes/documents.js';
import Message from './models/Message.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/workspaces', workspaceRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/documents', documentRoutes);
app.use('/uploads', express.static('uploads'));

// Socket.io Logic
io.on('connection', (socket) => {
  console.log('User connected to socket:', socket.id);

  socket.on('join-workspace', (workspaceId) => {
    socket.join(workspaceId);
    console.log(`User joined workspace: ${workspaceId}`);
  });

  socket.on('send-message', async (data) => {
    try {
      const newMessage = await Message.create({
        workspace: data.workspaceId,
        sender: data.senderId,
        text: data.text
      });

      const populatedMessage = await newMessage.populate('sender', 'name email profilePhoto');
      const obj = populatedMessage.toObject();
      obj.id = obj._id;

      io.to(data.workspaceId).emit('receive-message', obj);
    } catch (error) {
      console.error('Socket send-message error:', error);
    }
  });

  socket.on('delete-message', async (data) => {
    try {
      await Message.findByIdAndDelete(data.messageId);
      io.to(data.workspaceId).emit('message-deleted', data.messageId);
    } catch (error) {
      console.error('Socket delete-message error:', error);
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// MongoDB connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/taskade_clone';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error.message);
  });
