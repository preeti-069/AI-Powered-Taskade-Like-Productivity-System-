import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';
import { Send, Hash, Users, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const TeamChat = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [socket, setSocket] = useState(null);
  const [activeWorkspace, setActiveWorkspace] = useState(null);
  const [workspaceMembers, setWorkspaceMembers] = useState([]);
  const [selectedMessageId, setSelectedMessageId] = useState(null);
  const messagesEndRef = useRef(null);

  // We need the workspace ID. We'll fetch the workspace by name or just use the first one if we don't have it saved properly
  // For robustness, let's fetch my-workspaces and find the one matching localStorage.getItem("team")
  useEffect(() => {
    let newSocket;

    const fetchWorkspaceInfo = async () => {
      try {
        const teamName = localStorage.getItem("team");
        if (!teamName) {
          navigate("/team");
          return;
        }

        const res = await axios.get('/api/workspaces/my-workspaces');
        const workspace = res.data.find(ws => ws.name === teamName);
        
        if (workspace) {
          setActiveWorkspace(workspace);
          setWorkspaceMembers(workspace.members);
          
          // Fetch previous messages
          const msgRes = await axios.get(`/api/messages/${workspace.id}`);
          setMessages(msgRes.data);

          // Connect Socket
          newSocket = io('http://localhost:5000');
          setSocket(newSocket);

          newSocket.on('connect', () => {
            newSocket.emit('join-workspace', workspace.id);
          });

          newSocket.on('receive-message', (message) => {
            setMessages((prev) => {
              // Prevent duplicates just in case
              if (prev.some(m => m.id === message.id)) return prev;
              return [...prev, message];
            });
          });

          newSocket.on('message-deleted', (messageId) => {
            setMessages((prev) => prev.filter(m => m.id !== messageId));
          });
        }
      } catch (error) {
        console.error("Failed to load workspace for chat", error);
      }
    };

    if (user) {
      fetchWorkspaceInfo();
    }

    return () => {
      if (newSocket) newSocket.disconnect();
    };
  }, [user, navigate]);

  useEffect(() => {
    // Auto scroll to bottom
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !socket || !activeWorkspace) return;

    socket.emit('send-message', {
      workspaceId: activeWorkspace.id,
      senderId: user.id || user._id, // Just in case
      text: newMessage
    });

    setNewMessage("");
  };

  const handleDeleteForMe = (id) => {
    setMessages((prev) => prev.filter(m => m.id !== id));
    setSelectedMessageId(null);
  };

  const handleDeleteForEveryone = (id) => {
    if (!socket || !activeWorkspace) return;
    socket.emit('delete-message', { messageId: id, workspaceId: activeWorkspace.id });
    // Optimistic UI update so it disappears instantly
    setMessages((prev) => prev.filter(m => m.id !== id));
    setSelectedMessageId(null);
  };

  const getInitials = (name) => {
    return name ? name.charAt(0).toUpperCase() : 'U';
  };

  return (
    <div className="flex h-[calc(100vh-80px)] bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden m-6">
      {/* Sidebar - Channels / Members */}
      <div className="w-64 bg-gray-50 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="font-bold text-gray-900 text-lg flex items-center gap-2">
            {activeWorkspace ? activeWorkspace.name : "Loading..."}
          </h2>
        </div>
        
        <div className="p-4 flex-1 overflow-y-auto">
          <div className="mb-6">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Channels</h3>
            <button className="flex items-center gap-2 w-full px-3 py-2 bg-teal-50 text-teal-700 font-medium rounded-lg">
              <Hash className="w-4 h-4" />
              general
            </button>
          </div>

          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center justify-between">
              Members
              <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">{workspaceMembers.length}</span>
            </h3>
            <div className="space-y-1">
              {workspaceMembers.map(member => (
                <div key={member.userId || member._id} className="flex items-center gap-3 px-3 py-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                  <div className="relative">
                    {member.profilePhoto ? (
                      <img src={`http://localhost:5000${member.profilePhoto}`} alt="avatar" className="w-6 h-6 rounded-full object-cover" />
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                        {getInitials(member.name)}
                      </div>
                    )}
                    <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 border border-white rounded-full"></div>
                  </div>
                  <span className="text-sm text-gray-700 truncate">{member.name} {member.userId === (user?.id || user?._id) ? "(You)" : ""}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between shadow-sm z-10">
          <div className="flex items-center gap-3">
            <Hash className="w-6 h-6 text-gray-400" />
            <div>
              <h2 className="font-bold text-gray-900">general</h2>
              <p className="text-xs text-gray-500">Company-wide announcements and work-based matters</p>
            </div>
          </div>
        </div>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <Hash className="w-16 h-16 mb-4 text-gray-300" />
              <p className="text-lg font-medium text-gray-600">Welcome to #general!</p>
              <p className="text-sm">This is the start of the chat history.</p>
            </div>
          ) : (
            messages.map((msg, idx) => {
              const isMe = msg.sender?._id === (user?.id || user?._id);
              const showAvatar = idx === 0 || messages[idx - 1].sender?._id !== msg.sender?._id;

              return (
                <div key={msg.id} className={`flex gap-4 ${isMe ? 'flex-row-reverse' : ''}`}>
                  {showAvatar ? (
                    msg.sender?.profilePhoto ? (
                      <img src={`http://localhost:5000${msg.sender.profilePhoto}`} alt="avatar" className="w-10 h-10 rounded-full object-cover shadow-sm flex-shrink-0" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 flex-shrink-0 flex items-center justify-center text-white font-bold shadow-sm">
                        {getInitials(msg.sender?.name)}
                      </div>
                    )
                  ) : (
                    <div className="w-10 flex-shrink-0"></div>
                  )}
                  
                  <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    {showAvatar && (
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="font-bold text-sm text-gray-900">{msg.sender?.name}</span>
                        <span className="text-xs text-gray-400">
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    )}
                    <div className="relative">
                      <div 
                        onClick={() => setSelectedMessageId(selectedMessageId === msg.id ? null : msg.id)}
                        className={`px-4 py-2.5 cursor-pointer max-w-xl text-sm shadow-sm transition-opacity hover:opacity-90 ${
                          isMe 
                            ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-2xl rounded-tr-none' 
                            : 'bg-white border border-gray-100 text-gray-800 rounded-2xl rounded-tl-none'
                        }`}
                      >
                        {msg.text}
                      </div>

                      {/* Delete Menu */}
                      {selectedMessageId === msg.id && (
                        <div className={`absolute z-20 top-full mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-100 py-1 ${isMe ? 'right-0' : 'left-0'}`}>
                          <button 
                            onClick={() => handleDeleteForMe(msg.id)}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                          >
                            Delete for me
                          </button>
                          {isMe && (
                            <button 
                              onClick={() => handleDeleteForEveryone(msg.id)}
                              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                              Delete for everyone
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-200">
          <form onSubmit={handleSendMessage} className="flex gap-2 relative">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Message #general..."
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all text-sm"
            />
            <button
              type="submit"
              disabled={!newMessage.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 disabled:opacity-50 disabled:hover:bg-teal-500 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TeamChat;
