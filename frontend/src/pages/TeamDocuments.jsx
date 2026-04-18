import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { UploadCloud, File, FileText, Image as ImageIcon, Trash2, Download, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const TeamDocuments = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [documents, setDocuments] = useState([]);
  const [activeWorkspace, setActiveWorkspace] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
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
          fetchDocuments(workspace.id);
        }
      } catch (error) {
        console.error("Failed to load workspace for documents", error);
      }
    };

    if (user) {
      fetchWorkspaceInfo();
    }
  }, [user, navigate]);

  const fetchDocuments = async (workspaceId) => {
    try {
      const res = await axios.get(`/api/documents/workspace/${workspaceId}`);
      setDocuments(res.data);
    } catch (error) {
      console.error("Failed to fetch documents", error);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !activeWorkspace) return;

    setUploadError("");
    setIsUploading(true);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('workspaceId', activeWorkspace.id);

    try {
      const res = await axios.post('/api/documents/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      // Add new document to top of list
      setDocuments(prev => [res.data, ...prev]);
    } catch (error) {
      setUploadError(error.response?.data?.message || "Failed to upload document");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDeleteDocument = async (id) => {
    if (!window.confirm("Are you sure you want to delete this document?")) return;
    
    try {
      await axios.delete(`/api/documents/${id}`);
      setDocuments(prev => prev.filter(doc => doc.id !== id));
    } catch (error) {
      console.error("Failed to delete document", error);
      alert(error.response?.data?.message || "Failed to delete document");
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (mimeType) => {
    if (mimeType.startsWith('image/')) return <ImageIcon className="w-8 h-8 text-blue-500" />;
    if (mimeType.includes('pdf')) return <FileText className="w-8 h-8 text-red-500" />;
    return <File className="w-8 h-8 text-gray-500" />;
  };

  return (
    <div className="flex h-full bg-slate-50 overflow-y-auto">
      <div className="max-w-6xl mx-auto w-full p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Team Documents</h1>
            <p className="text-gray-500">Shared files for {activeWorkspace ? activeWorkspace.name : "your team"}</p>
          </div>
          
          <div className="flex gap-4">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search files..." 
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 w-64"
              />
            </div>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-all flex items-center gap-2"
              disabled={isUploading}
            >
              <UploadCloud className="w-5 h-5" />
              {isUploading ? "Uploading..." : "Upload File"}
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              className="hidden" 
            />
          </div>
        </div>

        {uploadError && (
          <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg mb-6 border border-red-100">
            {uploadError}
          </div>
        )}

        {documents.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-gray-200 rounded-2xl p-16 text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <UploadCloud className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No documents yet</h3>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">
              Upload your first document to share it with your team. Supported files include PDFs, Images, and more.
            </p>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="bg-teal-50 text-teal-700 border border-teal-100 px-6 py-2 rounded-lg font-medium hover:bg-teal-100 transition-colors"
            >
              Select File
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {documents.map((doc) => {
              const isOwner = doc.uploader._id === (user?.id || user?._id);
              const isAdmin = activeWorkspace?.admin?.userId === (user?.id || user?._id);
              const canDelete = isOwner || isAdmin;

              return (
                <div key={doc.id} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      {getFileIcon(doc.mimeType)}
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <a 
                        href={`http://localhost:5000/uploads/${doc.filename}`} 
                        download={doc.originalName}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 text-gray-400 hover:text-teal-600 hover:bg-teal-50 rounded"
                        title="Download"
                      >
                        <Download className="w-4 h-4" />
                      </a>
                      {canDelete && (
                        <button 
                          onClick={() => handleDeleteDocument(doc.id)}
                          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-gray-900 text-sm mb-1 truncate" title={doc.originalName}>
                    {doc.originalName}
                  </h3>
                  
                  <div className="flex justify-between items-center text-xs text-gray-500 mt-4">
                    <span className="truncate max-w-[120px]">By {doc.uploader?.name}</span>
                    <span>{formatFileSize(doc.size)}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {new Date(doc.createdAt).toLocaleDateString()}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamDocuments;
