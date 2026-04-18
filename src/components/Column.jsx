import TaskCard from './TaskCard';
import './Column.css';

function Column({
  columnId,
  title,
  tasks,
  deleteTask,
  moveTask,
  editTask,
  updateTaskPriority
}) {
  const getNextColumn = () => {
    if (columnId === 'todo') return 'inProgress';
    if (columnId === 'inProgress') return 'done';
    return null;
  };

  const getPreviousColumn = () => {
    if (columnId === 'inProgress') return 'todo';
    if (columnId === 'done') return 'inProgress';
    return null;
  };

  const nextColumn = getNextColumn();
  const previousColumn = getPreviousColumn();

  return (
    <div className="column">
      <div className="column-header">
        <h2>{title}</h2>
        <span className="task-count">{tasks.length}</span>
      </div>
      
      <div className="tasks-list">
        {tasks.length === 0 ? (
          <div className="empty-state">No tasks</div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              columnId={columnId}
              onDelete={deleteTask}
              onMove={moveTask}
              onEdit={editTask}
              onPriorityChange={updateTaskPriority}
              nextColumn={nextColumn}
              previousColumn={previousColumn}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Column;
