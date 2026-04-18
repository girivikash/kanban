import { useState } from 'react';
import Column from './Column';
import './Board.css';

function Board({
  tasks,
  searchQuery,
  addTask,
  deleteTask,
  moveTask,
  editTask,
  updateTaskPriority,
  getFilteredTasks
}) {
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('medium');

  const handleAddTask = () => {
    addTask(newTaskText, newTaskPriority);
    setNewTaskText('');
    setNewTaskPriority('medium');
  };

  return (
    <div className="board">
      {/* Task Input Section - Level 1 & Level 2 */}
      <div className="input-section">
        <div className="input-group">
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
            placeholder="Add a new task..."
            className="task-input"
          />
          {/* Level 2: Priority selector */}
          <select
            value={newTaskPriority}
            onChange={(e) => setNewTaskPriority(e.target.value)}
            className="priority-select"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button onClick={handleAddTask} className="add-btn">
            + Add Task
          </button>
        </div>
      </div>

      {/* Three Columns - Level 1 */}
      <div className="columns-container">
        <Column
          columnId="todo"
          title="To Do"
          tasks={getFilteredTasks(tasks.todo)}
          deleteTask={deleteTask}
          moveTask={moveTask}
          editTask={editTask}
          updateTaskPriority={updateTaskPriority}
        />
        <Column
          columnId="inProgress"
          title="In Progress"
          tasks={getFilteredTasks(tasks.inProgress)}
          deleteTask={deleteTask}
          moveTask={moveTask}
          editTask={editTask}
          updateTaskPriority={updateTaskPriority}
        />
        <Column
          columnId="done"
          title="Done"
          tasks={getFilteredTasks(tasks.done)}
          deleteTask={deleteTask}
          moveTask={moveTask}
          editTask={editTask}
          updateTaskPriority={updateTaskPriority}
        />
      </div>
    </div>
  );
}

export default Board;
