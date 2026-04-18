import React, { useState } from "react";
import {
  Plus,
  Calendar,
  Clock,
  Flag,
  Edit,
  Trash2,
  CheckCircle,
  Circle,
  TrendingUp,
  Users,
  Target,
  Brain,
  Zap,
  X
} from "lucide-react";
import { useTasks } from "../context/TaskContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const DashboardHome = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { tasks, addTask, updateTask, deleteTask, addSubtask, updateSubtask } = useTasks();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [newSubtask, setNewSubtask] = useState('');
  const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'medium', deadline: '' });
  const [editingTask, setEditingTask] = useState(null);

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    addTask(newTask);
    setNewTask({ title: '', description: '', priority: 'medium', deadline: '' });
    setShowCreateForm(false);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setNewTask({
      title: task.title,
      description: task.description || '',
      priority: task.priority,
      deadline: task.deadline || ''
    });
    setShowCreateForm(true);
  };

  const handleUpdateTask = (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    updateTask(editingTask.id, newTask);
    setNewTask({ title: '', description: '', priority: 'medium', deadline: '' });
    setEditingTask(null);
    setShowCreateForm(false);
  };

  const handleDeleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(id);
    }
  };

  const handleCancelEdit = () => {
    setShowCreateForm(false);
    setEditingTask(null);
    setNewTask({ title: '', description: '', priority: 'medium', deadline: '' });
  };

  const handleViewTask = (task) => {
    setSelectedTask(task);
  };

  const handleAddSubtask = (e) => {
    e.preventDefault();
    if (!newSubtask.trim()) return;

    addSubtask(selectedTask.id, { title: newSubtask });
    setNewSubtask('');
  };

  const handleToggleSubtask = (subtaskId) => {
    const subtask = selectedTask.subtasks.find(st => st.id === subtaskId);
    updateSubtask(selectedTask.id, subtaskId, { completed: !subtask.completed });
    setSelectedTask({
      ...selectedTask,
      subtasks: selectedTask.subtasks.map(st =>
        st.id === subtaskId ? { ...st, completed: !st.completed } : st
      )
    });
  };

  const getAISuggestions = (title, description) => {
    const suggestions = [];
    const text = (title + ' ' + description).toLowerCase();

    if (text.includes('urgent') || text.includes('asap') || text.includes('deadline')) {
      suggestions.push({ type: 'priority', value: 'high', reason: 'Task mentions urgency or deadline' });
    }

    if (text.includes('review') || text.includes('check') || text.includes('verify')) {
      suggestions.push({ type: 'priority', value: 'medium', reason: 'Review/check tasks are typically medium priority' });
    }

    if (text.includes('week') || text.includes('month')) {
      const days = text.includes('week') ? 7 : 30;
      const deadline = new Date();
      deadline.setDate(deadline.getDate() + days);
      suggestions.push({
        type: 'deadline',
        value: deadline.toISOString().split('T')[0],
        reason: `Suggested based on "${text.includes('week') ? 'week' : 'month'}" mention`
      });
    }

    if (text.includes('today') || text.includes('tomorrow') || text.includes('now')) {
      const deadline = new Date();
      if (text.includes('tomorrow')) deadline.setDate(deadline.getDate() + 1);
      suggestions.push({
        type: 'deadline',
        value: deadline.toISOString().split('T')[0],
        reason: 'Task mentions immediate timing'
      });
    }

    return suggestions;
  };

  const applyAISuggestion = (suggestion) => {
    if (suggestion.type === 'priority') {
      setNewTask({...newTask, priority: suggestion.value});
    } else if (suggestion.type === 'deadline') {
      setNewTask({...newTask, deadline: suggestion.value});
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-500 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-500 bg-green-50 border-green-200';
      default: return 'text-gray-500 bg-gray-50 border-gray-200';
    }
  };

  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const pendingTasks = tasks.filter(t => t.status !== 'done').length;
  const overdueTasks = tasks.filter(t => t.deadline && new Date(t.deadline) < new Date() && t.status !== 'done').length;

  return (
    <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, <span className="text-teal-600">{user?.name || 'User'}</span>! 👋
            </h1>
            <p className="text-gray-600 mt-1">
              Here's what's happening with your team today
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
              <Brain className="w-4 h-4 inline mr-2" />
              AI-Powered
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-6 rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02] text-left"
        >
          <Plus className="w-8 h-8 mb-3" />
          <h3 className="text-xl font-semibold mb-2">Create New Task</h3>
          <p className="text-teal-100">Add a task to your workspace</p>
        </button>

        <button
          onClick={() => navigate('/dashboard/kanban')}
          className="bg-white border-2 border-gray-200 p-6 rounded-xl hover:shadow-lg hover:border-teal-300 transition-all text-left"
        >
          <Target className="w-8 h-8 mb-3 text-teal-600" />
          <h3 className="text-xl font-semibold mb-2 text-gray-900">Kanban Board</h3>
          <p className="text-gray-600">Visualize your workflow</p>
        </button>

        <button
          onClick={() => navigate('/dashboard/calendar')}
          className="bg-white border-2 border-gray-200 p-6 rounded-xl hover:shadow-lg hover:border-teal-300 transition-all text-left"
        >
          <Calendar className="w-8 h-8 mb-3 text-teal-600" />
          <h3 className="text-xl font-semibold mb-2 text-gray-900">Calendar View</h3>
          <p className="text-gray-600">Schedule and plan ahead</p>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Tasks</p>
              <h2 className="text-3xl font-bold text-gray-900 mt-1">{tasks.length}</h2>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Completed</p>
              <h2 className="text-3xl font-bold text-green-600 mt-1">{completedTasks}</h2>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">In Progress</p>
              <h2 className="text-3xl font-bold text-yellow-600 mt-1">{pendingTasks}</h2>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Overdue</p>
              <h2 className="text-3xl font-bold text-red-600 mt-1">{overdueTasks}</h2>
            </div>
            <div className="bg-red-50 p-3 rounded-lg">
              <Flag className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Recent Tasks</h2>
          <button
            onClick={() => navigate('/dashboard/tasks')}
            className="text-teal-600 hover:text-teal-700 text-sm font-medium"
          >
            View All →
          </button>
        </div>

        {tasks.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-gray-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks yet</h3>
            <p className="text-gray-600 mb-4">Create your first task to get started</p>
            <button
              onClick={() => setShowCreateForm(true)}
              className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-2 rounded-lg hover:shadow-md transition-all"
            >
              Create Task
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.slice(0, 5).map((task) => (
              <div
                key={task.id}
                onClick={() => handleViewTask(task)}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-sm hover:border-teal-300 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${task.status === 'done' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                  <div>
                    <h3 className={`font-medium ${task.status === 'done' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                      {task.title}
                    </h3>
                    {task.deadline && (
                      <p className="text-sm text-gray-600">
                        Due: {new Date(task.deadline).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEditTask(task);
                    }}
                    className="p-1 text-gray-400 hover:text-teal-600"
                  >
                    <Edit size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create/Edit Task Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {editingTask ? 'Edit Task' : 'Create New Task'}
            </h2>

            <form onSubmit={editingTask ? handleUpdateTask : handleCreateTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Task Title</label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Enter task title"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent h-24 resize-none"
                  placeholder="Task description (optional)"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Deadline</label>
                  <input
                    type="date"
                    value={newTask.deadline}
                    onChange={(e) => setNewTask({...newTask, deadline: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* AI Suggestions */}
              {getAISuggestions(newTask.title, newTask.description).length > 0 && (
                <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Brain className="w-5 h-5 text-teal-600" />
                    <span className="text-sm font-medium text-teal-800">AI Suggestions</span>
                  </div>
                  <div className="space-y-2">
                    {getAISuggestions(newTask.title, newTask.description).map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => applyAISuggestion(suggestion)}
                        className="w-full text-left p-2 bg-white rounded border border-teal-200 hover:bg-teal-50 transition-colors"
                      >
                        <span className="text-sm text-teal-800 font-medium">
                          {suggestion.type === 'priority' ? `Set priority to ${suggestion.value}` : `Set deadline to ${suggestion.value}`}
                        </span>
                        <p className="text-xs text-teal-600 mt-1">{suggestion.reason}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-2 rounded-lg hover:shadow-md transition-all"
                >
                  {editingTask ? 'Update Task' : 'Create Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Task Detail Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{selectedTask.title}</h2>
                <button
                  onClick={() => setSelectedTask(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {selectedTask.description && (
                <p className="text-gray-600 mb-6">{selectedTask.description}</p>
              )}

              <div className="flex items-center gap-4 mb-6">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(selectedTask.priority)}`}>
                  {selectedTask.priority} priority
                </span>
                {selectedTask.deadline && (
                  <span className="text-gray-600 text-sm">
                    Due: {new Date(selectedTask.deadline).toLocaleDateString()}
                  </span>
                )}
              </div>

              {/* Subtasks */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Subtasks</h3>
                <div className="space-y-3">
                  {selectedTask.subtasks?.map((subtask) => (
                    <div key={subtask.id} className="flex items-center gap-3">
                      <button
                        onClick={() => handleToggleSubtask(subtask.id)}
                        className="text-gray-400 hover:text-teal-600"
                      >
                        {subtask.completed ? <CheckCircle className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                      </button>
                      <span className={`flex-1 ${subtask.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                        {subtask.title}
                      </span>
                    </div>
                  ))}

                  <form onSubmit={handleAddSubtask} className="flex gap-3 mt-4">
                    <input
                      type="text"
                      value={newSubtask}
                      onChange={(e) => setNewSubtask(e.target.value)}
                      placeholder="Add a subtask..."
                      className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-2 rounded-lg hover:shadow-md transition-all"
                    >
                      Add
                    </button>
                  </form>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => {
                    handleEditTask(selectedTask);
                    setSelectedTask(null);
                  }}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Edit Task
                </button>
                <button
                  onClick={() => {
                    handleDeleteTask(selectedTask.id);
                    setSelectedTask(null);
                  }}
                  className="flex-1 bg-red-100 text-red-700 py-2 rounded-lg hover:bg-red-200 transition-colors"
                >
                  Delete Task
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default DashboardHome;
