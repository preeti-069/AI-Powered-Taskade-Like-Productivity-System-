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
  Target,
  Brain,
  Zap,
  X,
  Move
} from "lucide-react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useTasks } from "../context/TaskContext";

const Kanban = () => {
  const { tasks, updateTask, addTask: addTaskToContext, deleteTask } = useTasks();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'medium', deadline: '' });
  const [editingTask, setEditingTask] = useState(null);

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    addTaskToContext(newTask);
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

  const handleCancelEdit = () => {
    setShowCreateForm(false);
    setEditingTask(null);
    setNewTask({ title: '', description: '', priority: 'medium', deadline: '' });
  };

  const handleDeleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(id);
    }
  };

  const groupedTasks = {
    todo: tasks.filter(t => t.status === 'todo'),
    inProgress: tasks.filter(t => t.status === 'in-progress'),
    done: tasks.filter(t => t.status === 'done')
  };

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (destination.droppableId === source.droppableId && destination.index === source.index) {
      return;
    }

    const statusMap = {
      'todo-column': 'todo',
      'in-progress-column': 'in-progress',
      'done-column': 'done'
    };

    const newStatus = statusMap[destination.droppableId];
    updateTask(draggableId, { status: newStatus });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-500 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-500 bg-green-50 border-green-200';
      default: return 'text-gray-500 bg-gray-50 border-gray-200';
    }
  };

  const getColumnIcon = (columnType) => {
    switch (columnType) {
      case 'todo': return <Circle className="w-5 h-5 text-blue-600" />;
      case 'in-progress': return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'done': return <CheckCircle className="w-5 h-5 text-green-600" />;
      default: return <Circle className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Kanban Board <span className="text-teal-600">📋</span>
            </h1>
            <p className="text-gray-600 mt-1">
              Drag and drop tasks to organize your workflow
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
              <Move className="w-4 h-4 inline mr-2" />
              Drag & Drop
            </div>
            <button
              onClick={() => setShowCreateForm(true)}
              className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-2 rounded-lg hover:shadow-md transition-all flex items-center gap-2"
            >
              <Plus size={20} />
              Add Task
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">To Do</p>
              <h2 className="text-3xl font-bold text-blue-600 mt-1">{groupedTasks.todo.length}</h2>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <Circle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">In Progress</p>
              <h2 className="text-3xl font-bold text-yellow-600 mt-1">{groupedTasks.inProgress.length}</h2>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Done</p>
              <h2 className="text-3xl font-bold text-green-600 mt-1">{groupedTasks.done.length}</h2>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Tasks</p>
              <h2 className="text-3xl font-bold text-gray-900 mt-1">{tasks.length}</h2>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <Target className="w-6 h-6 text-gray-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          {[
            { key: "todo", label: "To Do", status: "todo", droppableId: "todo-column", color: "blue" },
            { key: "inProgress", label: "In Progress", status: "in-progress", droppableId: "in-progress-column", color: "yellow" },
            { key: "done", label: "Done", status: "done", droppableId: "done-column", color: "green" }
          ].map((col) => (

            <Droppable key={col.droppableId} droppableId={col.droppableId}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`bg-white border-2 rounded-xl min-h-[500px] p-6 transition-all ${
                    snapshot.isDraggingOver
                      ? `border-${col.color}-400 bg-${col.color}-50/30 shadow-lg`
                      : `border-gray-200 hover:border-${col.color}-300`
                  }`}
                >

                  <div className="flex items-center gap-3 mb-6">
                    {getColumnIcon(col.status)}
                    <h2 className="text-xl font-semibold text-gray-900">
                      {col.label}
                    </h2>
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-sm font-medium">
                      {groupedTasks[col.key].length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {groupedTasks[col.key].map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`bg-white border border-gray-200 rounded-lg p-4 cursor-move transition-all hover:shadow-md hover:border-teal-300 ${
                              snapshot.isDragging ? 'shadow-xl rotate-2 scale-105' : ''
                            }`}
                          >
                            <div className="flex items-start justify-between mb-3">
                              <h3 className="font-medium text-gray-900 flex-1">{task.title}</h3>
                              <div className="flex items-center gap-2 ml-2">
                                <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(task.priority)}`}>
                                  {task.priority}
                                </span>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEditTask(task);
                                  }}
                                  className="p-1 text-gray-400 hover:text-teal-600 transition-colors"
                                >
                                  <Edit size={14} />
                                </button>
                              </div>
                            </div>

                            {task.description && (
                              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{task.description}</p>
                            )}

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                {task.deadline && (
                                  <div className="flex items-center gap-1 text-xs text-gray-500">
                                    <Calendar size={12} />
                                    {new Date(task.deadline).toLocaleDateString()}
                                  </div>
                                )}
                              </div>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteTask(task.id);
                                }}
                                className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>

                  {groupedTasks[col.key].length === 0 && (
                    <div className="text-center py-8 text-gray-400">
                      <div className="bg-gray-50 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                        {getColumnIcon(col.status)}
                      </div>
                      <p className="text-sm">No tasks in {col.label.toLowerCase()}</p>
                    </div>
                  )}

                </div>
              )}
            </Droppable>

          ))}

        </div>
      </DragDropContext>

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

    </div>
  );
};

export default Kanban;