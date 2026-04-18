import React, { useState, useMemo } from 'react';
import Calendar from 'react-calendar';
import { Clock, Plus, Calendar as CalendarIcon, CheckCircle2, Circle, Trash2, X } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import './CalendarView.css';

const CalendarView = () => {
  const { tasks, addTask, updateTask, deleteTask } = useTasks();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddForm, setShowAddForm] = useState(false);
  
  // New Reminder Form State
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('12:00');
  const [newPriority, setNewPriority] = useState('medium');
  const [newColor, setNewColor] = useState('#0d9488'); // default teal

  // Generate a map of dates to tasks
  const tasksByDate = useMemo(() => {
    const map = {};
    tasks.forEach(task => {
      // Use reminderDate if available, fallback to deadline, fallback to createdAt
      const dateString = task.reminderDate 
        ? new Date(task.reminderDate).toDateString() 
        : task.deadline 
          ? new Date(task.deadline).toDateString() 
          : new Date(task.createdAt).toDateString();

      if (!map[dateString]) map[dateString] = [];
      map[dateString].push(task);
    });
    return map;
  }, [tasks]);

  // Tasks for the currently selected date
  const selectedDateTasks = tasksByDate[selectedDate.toDateString()] || [];

  // Function to add dots to calendar tiles
  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const dateString = date.toDateString();
      const dayTasks = tasksByDate[dateString];
      if (dayTasks && dayTasks.length > 0) {
        return (
          <div className="calendar-dots-container">
            {dayTasks.slice(0, 3).map((task, idx) => (
              <span 
                key={idx} 
                className="calendar-dot" 
                style={{ backgroundColor: task.color || '#0d9488' }}
              />
            ))}
            {dayTasks.length > 3 && <span className="calendar-dot" style={{ backgroundColor: '#94a3b8' }} />}
          </div>
        );
      }
    }
    return null;
  };

  const handleAddReminder = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    // Construct Date object combining selectedDate and newTime
    const [hours, minutes] = newTime.split(':');
    const reminderDate = new Date(selectedDate);
    reminderDate.setHours(parseInt(hours, 10));
    reminderDate.setMinutes(parseInt(minutes, 10));
    reminderDate.setSeconds(0);

    const taskObj = {
      title: newTitle,
      priority: newPriority,
      status: 'todo',
      deadline: reminderDate, // Set deadline and reminder to same time for unified view
      reminderDate: reminderDate,
      color: newColor
    };

    await addTask(taskObj);
    
    // Reset form
    setNewTitle('');
    setNewTime('12:00');
    setShowAddForm(false);
  };

  const toggleTaskStatus = (task) => {
    updateTask(task.id, { 
      status: task.status === 'done' ? 'todo' : 'done' 
    });
  };

  const formatTime = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const colors = [
    { value: '#0d9488', label: 'Teal' },
    { value: '#0284c7', label: 'Blue' },
    { value: '#7c3aed', label: 'Purple' },
    { value: '#e11d48', label: 'Rose' },
    { value: '#ea580c', label: 'Orange' },
  ];

  return (
    <div className="flex h-[calc(100vh-80px)] bg-gray-50/50 p-6 gap-6">
      
      {/* LEFT PANEL: CALENDAR */}
      <div className="w-full lg:w-7/12 bg-white rounded-3xl shadow-sm border border-gray-200 p-8 flex flex-col">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-teal-50 rounded-xl">
            <CalendarIcon className="w-6 h-6 text-teal-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Calendar</h2>
            <p className="text-sm text-gray-500">Schedule tasks and set reminders</p>
          </div>
        </div>

        <div className="flex-1 bg-gray-50/50 rounded-2xl p-4 border border-gray-100 flex items-center justify-center">
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            tileContent={tileContent}
            className="custom-calendar"
          />
        </div>
      </div>

      {/* RIGHT PANEL: TASKS & REMINDERS */}
      <div className="w-full lg:w-5/12 bg-white rounded-3xl shadow-sm border border-gray-200 p-8 flex flex-col relative overflow-hidden">
        
        {/* Dynamic Header */}
        <div className="mb-6 pb-6 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
            </h3>
            <p className="text-teal-600 font-medium">
              {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
          <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center font-bold text-xl">
            {selectedDate.getDate()}
          </div>
        </div>

        {/* Task List */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar mb-6">
          {selectedDateTasks.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <Clock className="w-12 h-12 mb-3 text-gray-300" />
              <p className="font-medium text-gray-500">No reminders scheduled</p>
              <p className="text-sm mt-1">Enjoy your free day!</p>
            </div>
          ) : (
            selectedDateTasks.sort((a,b) => new Date(a.reminderDate || a.createdAt) - new Date(b.reminderDate || b.createdAt)).map(task => (
              <div 
                key={task.id} 
                className={`group flex items-start gap-4 p-4 rounded-2xl border transition-all ${task.status === 'done' ? 'bg-gray-50 border-gray-100 opacity-60' : 'bg-white border-gray-100 hover:border-teal-200 hover:shadow-md'}`}
              >
                <button 
                  onClick={() => toggleTaskStatus(task)}
                  className={`mt-1 flex-shrink-0 transition-colors ${task.status === 'done' ? 'text-teal-500' : 'text-gray-300 hover:text-teal-400'}`}
                >
                  {task.status === 'done' ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                </button>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className={`font-semibold ${task.status === 'done' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                      {task.title}
                    </h4>
                    <span 
                      className="text-xs font-bold px-2 py-1 rounded-full text-white" 
                      style={{ backgroundColor: task.color || '#0d9488' }}
                    >
                      {formatTime(task.reminderDate || task.deadline)}
                    </span>
                  </div>
                  
                  {task.description && (
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{task.description}</p>
                  )}
                </div>

                <button 
                  onClick={() => deleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Add Reminder Form Overlay */}
        {showAddForm ? (
          <div className="absolute inset-x-0 bottom-0 bg-white p-6 border-t border-gray-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] rounded-b-3xl transform transition-transform animate-slide-up">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-bold text-gray-900">New Reminder</h4>
              <button onClick={() => setShowAddForm(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddReminder} className="space-y-4">
              <input
                autoFocus
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="What do you need to do?"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Time</label>
                  <input
                    type="time"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                
                <div className="flex-1">
                  <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Color</label>
                  <div className="flex gap-2 items-center h-[38px]">
                    {colors.map(c => (
                      <button
                        key={c.value}
                        type="button"
                        onClick={() => setNewColor(c.value)}
                        className={`w-6 h-6 rounded-full transition-transform ${newColor === c.value ? 'scale-125 ring-2 ring-offset-2 ring-gray-300' : 'hover:scale-110'}`}
                        style={{ backgroundColor: c.value }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={!newTitle.trim()}
                className="w-full py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50"
              >
                Save Reminder
              </button>
            </form>
          </div>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full py-4 bg-gray-50 hover:bg-teal-50 text-teal-600 border border-dashed border-gray-300 hover:border-teal-300 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
          >
            <Plus className="w-5 h-5" />
            Schedule Reminder
          </button>
        )}

      </div>
    </div>
  );
};

export default CalendarView;
