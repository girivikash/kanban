import { useState } from 'react';
import './TaskCard.css';

function TaskCard({
  task,
  columnId,
  onDelete,
  onMove,
  onEdit,
  onPriorityChange,
  nextColumn,
  previousColumn
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [showPriorityMenu, setShowPriorityMenu] = useState(false);

  // Level 2: Handle task editing
  const handleSaveEdit = () => {
    if (editText.trim()) {
      onEdit(columnId, task.id, editText);
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  // Level 2: Get border color based on priority
  const getPriorityBorderColor = () => {
    switch (task.priority) {
      case 'high':
        return '#ff6b6b'; // Red
      case 'low':
        return '#51cf66'; // Green
      case 'medium':
      default:
        return '#ffd43b'; // Yellow
    }
  };

  // Get priority badge color
  const getPriorityBadgeColor = () => {
    switch (task.priority) {
      case 'high':
        return 'priority-high';
      case 'low':
        return 'priority-low';
      case 'medium':
      default:
        return 'priority-medium';
    }
  };

  if (isEditing) {
    return (
      <div className="task-card editing" style={{ borderLeft: `4px solid ${getPriorityBorderColor()}` }}>
        <div className="edit-container">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="edit-input"
            autoFocus
            onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit()}
          />
          <div className="edit-actions">
            <button onClick={handleSaveEdit} className="save-btn">✓</button>
            <button onClick={handleCancelEdit} className="cancel-btn">✕</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="task-card"
      style={{ borderLeft: `4px solid ${getPriorityBorderColor()}` }}
    >
      {/* Task Text - Level 2: Clickable to edit */}
      <div className="task-content">
        <p 
          className="task-text" 
          onClick={() => setIsEditing(true)}
          title="Click to edit"
        >
          {task.text}
        </p>
        
        {/* Level 2: Priority Badge */}
        <div className={`priority-badge ${getPriorityBadgeColor()}`}>
          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="task-actions">
        {/* Level 1: Move buttons */}
        <div className="move-buttons">
          {previousColumn && (
            <button
              onClick={() => onMove(columnId, previousColumn, task.id)}
              className="move-btn move-left"
              title="Move to previous column"
            >
              ← 
            </button>
          )}
          {nextColumn && (
            <button
              onClick={() => onMove(columnId, nextColumn, task.id)}
              className="move-btn move-right"
              title="Move to next column"
            >
              →
            </button>
          )}
        </div>

        {/* Level 2: Priority menu */}
        <div className="priority-menu-container">
          <button
            onClick={() => setShowPriorityMenu(!showPriorityMenu)}
            className="priority-btn"
            title="Change priority"
          >
            🎯
          </button>
          {showPriorityMenu && (
            <div className="priority-dropdown">
              <button
                onClick={() => {
                  onPriorityChange(columnId, task.id, 'high');
                  setShowPriorityMenu(false);
                }}
                className="priority-option priority-high"
              >
                High (Red)
              </button>
              <button
                onClick={() => {
                  onPriorityChange(columnId, task.id, 'medium');
                  setShowPriorityMenu(false);
                }}
                className="priority-option priority-medium"
              >
                Medium (Yellow)
              </button>
              <button
                onClick={() => {
                  onPriorityChange(columnId, task.id, 'low');
                  setShowPriorityMenu(false);
                }}
                className="priority-option priority-low"
              >
                Low (Green)
              </button>
            </div>
          )}
        </div>

        {/* Level 1: Delete button */}
        <button
          onClick={() => onDelete(columnId, task.id)}
          className="delete-btn"
          title="Delete task"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
