import React, { useState, useEffect } from 'react';

// Component for a personal task card
const TaskCard = ({ task, onToggleComplete, onDelete }) => {
  // Get color based on urgency level
  const getUrgencyColor = (level) => {
    switch(level) {
      case 5: return 'border-red-500 bg-red-50'; // Bright Red
      case 4: return 'border-orange-500 bg-orange-50'; // Orange
      case 3: return 'border-yellow-500 bg-yellow-50'; // Yellow
      case 2: return 'border-green-500 bg-green-50'; // Green
      case 1: return 'border-blue-500 bg-blue-50'; // Blue
      default: return 'border-gray-300 bg-white';
    }
  };
  
  // Format date to show "Due Today" if applicable
  const formatDate = (dateString) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const dueDate = new Date(dateString);
    dueDate.setHours(0, 0, 0, 0);
    
    if (dueDate.getTime() === today.getTime()) {
      return 'Due Today';
    }
    
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };
  
  return (
    <div 
      className={`border-l-4 rounded-lg shadow-md p-4 mb-4 ${getUrgencyColor(task.urgency)}`}
      onDoubleClick={() => onDelete(task.id)}
    >
      <div className="flex items-start">
        <input 
          type="checkbox" 
          checked={task.completed} 
          onChange={() => onToggleComplete(task.id)}
          className="h-5 w-5 mt-0.5 text-primary focus:ring-primary border-gray-300 rounded"
        />
        <div className="ml-3 flex-1">
          <h3 className={`text-lg font-medium ${task.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
            {task.name}
          </h3>
          <p className={`text-sm ${
            formatDate(task.dueDate) === 'Due Today' 
              ? 'text-red-600 font-medium' 
              : 'text-gray-500'
          }`}>
            {formatDate(task.dueDate)}
          </p>
        </div>
        <div className="px-2 py-1 rounded-full text-xs font-semibold bg-white">
          Priority {task.urgency}
        </div>
      </div>
      <div className="mt-2 text-xs text-gray-400">
        Double-click to delete
      </div>
    </div>
  );
};

// Modal for adding a new task
const AddTaskModal = ({ isOpen, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [urgency, setUrgency] = useState(3);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      name,
      dueDate,
      urgency: Number(urgency),
      completed: false,
      id: Date.now()
    });
    setName('');
    setDueDate('');
    setUrgency(3);
    onClose();
  };
  
  // Set default due date to tomorrow
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDueDate(tomorrow.toISOString().split('T')[0]);
  }, [isOpen]);
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Add New Task</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="task-name">
              Task Name
            </label>
            <input 
              id="task-name"
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="border rounded w-full py-2 px-3 text-gray-700" 
              required 
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="due-date">
              Due Date
            </label>
            <input 
              id="due-date"
              type="date" 
              value={dueDate} 
              onChange={(e) => setDueDate(e.target.value)} 
              className="border rounded w-full py-2 px-3 text-gray-700" 
              required 
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="urgency">
              Urgency Level (1-5)
            </label>
            <select 
              id="urgency"
              value={urgency} 
              onChange={(e) => setUrgency(e.target.value)} 
              className="border rounded w-full py-2 px-3 text-gray-700" 
              required
            >
              <option value={1}>1 - Low Priority (Blue)</option>
              <option value={2}>2 - Normal Priority (Green)</option>
              <option value={3}>3 - Medium Priority (Yellow)</option>
              <option value={4}>4 - High Priority (Orange)</option>
              <option value={5}>5 - Urgent Priority (Red)</option>
            </select>
          </div>
          
          <div className="flex justify-end">
            <button 
              type="button" 
              onClick={onClose}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded"
            >
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  
  // Load tasks from localStorage when component mounts
  useEffect(() => {
    const savedTasks = localStorage.getItem('personalTasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);
  
  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('personalTasks', JSON.stringify(tasks));
  }, [tasks]);
  
  // Remove completed tasks after one day
  useEffect(() => {
    const oneDayAgo = new Date();
    oneDayAgo.setDate(oneDayAgo.getDate() - 1);
    
    const interval = setInterval(() => {
      setTasks(prevTasks => 
        prevTasks.filter(task => 
          !task.completed || 
          (task.completed && new Date(task.completedAt) > oneDayAgo)
        )
      );
    }, 24 * 60 * 60 * 1000); // Check once a day
    
    return () => clearInterval(interval);
  }, []);
  
  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };
  
  const handleToggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id 
        ? { 
            ...task, 
            completed: !task.completed, 
            completedAt: !task.completed ? new Date().toISOString() : null 
          } 
        : task
    ));
  };
  
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };
  
  // Sort tasks by urgency (high to low) and then by completion status
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed && !b.completed) return 1;
    if (!a.completed && b.completed) return -1;
    return b.urgency - a.urgency;
  });
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">My Tasks</h1>
        <button
          onClick={() => setShowAddTaskModal(true)}
          className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded inline-flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add Task
        </button>
      </div>
      
      <div className="grid md:grid-cols-2 gap-4">
        {sortedTasks.map(task => (
          <TaskCard 
            key={task.id} 
            task={task}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDeleteTask}
          />
        ))}
      </div>
      
      {tasks.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">No tasks yet</h3>
          <p className="mt-1 text-gray-500">Add a task to get started</p>
        </div>
      )}
      
      <AddTaskModal 
        isOpen={showAddTaskModal} 
        onClose={() => setShowAddTaskModal(false)} 
        onAdd={handleAddTask} 
      />
    </div>
  );
};

export default MyTasks;
