import { useState, useEffect } from 'react';
import Board from './components/Board';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    // Level 2: Load from localStorage on initialization
    const saved = localStorage.getItem('kanbanTasks');
    return saved ? JSON.parse(saved) : {
      'todo': [],
      'inProgress': [],
      'done': []
    };
  });

  const [searchQuery, setSearchQuery] = useState('');
  
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('kanbanTheme');
    return saved || 'dark';
  });

  // Level 2: Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('kanbanTasks', JSON.stringify(tasks));
  }, [tasks]);

  // Save theme to localStorage
  useEffect(() => {
    localStorage.setItem('kanbanTheme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'vibrant' : 'dark');
  };

  // Level 2: Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('kanbanTasks', JSON.stringify(tasks));
  }, [tasks]);

  // Level 1: Add a new task
  const addTask = (text, priority = 'medium') => {
    if (!text.trim()) return;
    
    const newTask = {
      id: Date.now(),
      text,
      priority
    };

    setTasks(prev => ({
      ...prev,
      todo: [...prev.todo, newTask]
    }));
  };

  // Level 1: Delete a task
  const deleteTask = (columnId, taskId) => {
    setTasks(prev => ({
      ...prev,
      [columnId]: prev[columnId].filter(task => task.id !== taskId)
    }));
  };

  // Level 1: Move a task to another column
  const moveTask = (fromColumn, toColumn, taskId) => {
    const task = tasks[fromColumn].find(t => t.id === taskId);
    if (!task) return;

    setTasks(prev => ({
      ...prev,
      [fromColumn]: prev[fromColumn].filter(t => t.id !== taskId),
      [toColumn]: [...prev[toColumn], task]
    }));
  };

  // Level 2: Edit task text
  const editTask = (columnId, taskId, newText) => {
    if (!newText.trim()) return;

    setTasks(prev => ({
      ...prev,
      [columnId]: prev[columnId].map(task =>
        task.id === taskId ? { ...task, text: newText } : task
      )
    }));
  };

  // Level 2: Update task priority
  const updateTaskPriority = (columnId, taskId, newPriority) => {
    setTasks(prev => ({
      ...prev,
      [columnId]: prev[columnId].map(task =>
        task.id === taskId ? { ...task, priority: newPriority } : task
      )
    }));
  };

  // Level 3: Filter tasks by search query
  const getFilteredTasks = (columnTasks) => {
    if (!searchQuery.trim()) return columnTasks;
    return columnTasks.filter(task =>
      task.text.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  return (
    <div className={`app theme-${theme}`}>
      <header className="app-header">
        <div className="header-top">
          <h1>📋 Kanban Task Board</h1>
          <button className="theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === 'dark' ? 'Teal/Green' : 'Dark'} mode`}>
            {theme === 'dark' ? '🌿' : '🌙'}
          </button>
        </div>
        {/* Level 3: Search filter */}
        <div className="search-container">
          <input
            type="text"
            placeholder="🔍 Search tasks..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>

      <Board
        tasks={tasks}
        searchQuery={searchQuery}
        addTask={addTask}
        deleteTask={deleteTask}
        moveTask={moveTask}
        editTask={editTask}
        updateTaskPriority={updateTaskPriority}
        getFilteredTasks={getFilteredTasks}
      />
    </div>
  );
}

export default App;
