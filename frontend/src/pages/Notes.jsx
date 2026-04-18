import React, { useState, useEffect } from "react";
import { Plus, Save, Edit, Trash2, FileText } from "lucide-react";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');

  useEffect(() => {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  const saveNotes = (newNotes) => {
    setNotes(newNotes);
    localStorage.setItem('notes', JSON.stringify(newNotes));
  };

  const createNewNote = () => {
    const newNote = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updatedNotes = [newNote, ...notes];
    saveNotes(updatedNotes);
    setSelectedNote(newNote);
    setNoteTitle(newNote.title);
    setNoteContent(newNote.content);
    setIsEditing(true);
  };

  const saveNote = () => {
    if (!selectedNote) return;

    const updatedNotes = notes.map(note =>
      note.id === selectedNote.id
        ? {
            ...note,
            title: noteTitle,
            content: noteContent,
            updatedAt: new Date().toISOString()
          }
        : note
    );
    saveNotes(updatedNotes);
    setSelectedNote({
      ...selectedNote,
      title: noteTitle,
      content: noteContent,
      updatedAt: new Date().toISOString()
    });
    setIsEditing(false);
  };

  const deleteNote = (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      const updatedNotes = notes.filter(note => note.id !== noteId);
      saveNotes(updatedNotes);
      if (selectedNote && selectedNote.id === noteId) {
        setSelectedNote(null);
        setNoteTitle('');
        setNoteContent('');
        setIsEditing(false);
      }
    }
  };

  const selectNote = (note) => {
    setSelectedNote(note);
    setNoteTitle(note.title);
    setNoteContent(note.content);
    setIsEditing(false);
  };

  return (
    <div className="h-full flex text-white">
      {/* Sidebar - Notes List */}
      <div className="w-80 bg-slate-800 border-r border-slate-700 flex flex-col">
        <div className="p-4 border-b border-slate-700">
          <button
            onClick={createNewNote}
            className="w-full bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition"
          >
            <Plus size={18} />
            New Note
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {notes.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              <FileText size={48} className="mx-auto mb-2 opacity-50" />
              <p>No notes yet</p>
              <p className="text-sm">Create your first note!</p>
            </div>
          ) : (
            notes.map(note => (
              <div
                key={note.id}
                onClick={() => selectNote(note)}
                className={`p-4 border-b border-slate-700 cursor-pointer hover:bg-slate-700 transition ${
                  selectedNote && selectedNote.id === note.id ? 'bg-slate-700' : ''
                }`}
              >
                <h3 className="font-medium truncate">{note.title}</h3>
                <p className="text-sm text-gray-400 mt-1 truncate">
                  {note.content || 'No content'}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  {new Date(note.updatedAt).toLocaleDateString()}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {selectedNote ? (
          <>
            {/* Note Header */}
            <div className="p-4 border-b border-slate-700 flex items-center justify-between">
              <div className="flex-1">
                {isEditing ? (
                  <input
                    type="text"
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="Note title..."
                  />
                ) : (
                  <h1 className="text-2xl font-bold">{selectedNote.title}</h1>
                )}
              </div>
              <div className="flex items-center gap-2">
                {isEditing ? (
                  <>
                    <button
                      onClick={saveNote}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center gap-2"
                    >
                      <Save size={16} />
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setIsEditing(false);
                        setNoteTitle(selectedNote.title);
                        setNoteContent(selectedNote.content);
                      }}
                      className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center gap-2"
                    >
                      <Edit size={16} />
                      Edit
                    </button>
                    <button
                      onClick={() => deleteNote(selectedNote.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded flex items-center gap-2"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Note Content */}
            <div className="flex-1 p-4">
              {isEditing ? (
                <textarea
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  className="w-full h-full bg-slate-700 border border-slate-600 text-white rounded p-4 focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
                  placeholder="Start writing your note..."
                />
              ) : (
                <div className="h-full bg-slate-700/50 rounded p-4 whitespace-pre-wrap">
                  {selectedNote.content || (
                    <span className="text-gray-500 italic">This note is empty. Click Edit to start writing.</span>
                  )}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <FileText size={64} className="mx-auto mb-4 opacity-50" />
              <h2 className="text-xl font-semibold mb-2">Select a note to view</h2>
              <p>Choose a note from the sidebar or create a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notes;