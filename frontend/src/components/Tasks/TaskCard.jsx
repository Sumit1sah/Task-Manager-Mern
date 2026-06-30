import { useTasks } from '../../context/TaskContext';
import { formatDate, isOverdue, getPriorityClass, getPriorityColor } from '../../utils/helpers';
import { Calendar, Pencil, Trash2, Check } from 'lucide-react';

const TaskCard = ({ task, onEdit }) => {
  const { deleteTask, toggleTask } = useTasks();

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (window.confirm('Delete this task?')) {
      await deleteTask(task._id);
    }
  };

  const handleToggle = async (e) => {
    e.stopPropagation();
    await toggleTask(task._id);
  };

  const overdue = isOverdue(task.dueDate, task.completed);
  const formattedDate = formatDate(task.dueDate);
  const priorityColor = getPriorityColor(task.priority);

  return (
    <div
      className={`task-card ${task.completed ? 'completed' : ''}`}
      style={{ '--priority-color': priorityColor }}
    >
      <div className="task-card-header">
        {/* Checkbox */}
        <div
          className={`task-checkbox ${task.completed ? 'checked' : ''}`}
          onClick={handleToggle}
          role="checkbox"
          aria-checked={task.completed}
          title={task.completed ? 'Mark as pending' : 'Mark as completed'}
        >
          {task.completed && <Check size={12} color="white" strokeWidth={3} />}
        </div>

        <div className="task-title-wrap">
          <h3 className="task-title">{task.title}</h3>
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        <span className={`priority-badge ${getPriorityClass(task.priority)}`}>
          {task.priority}
        </span>

        {task.completed && (
          <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>✓ Done</span>
        )}

        {formattedDate && (
          <span className={`due-date ${overdue ? 'overdue' : ''}`}>
            <Calendar size={12} />
            {overdue ? `Overdue · ${formattedDate}` : formattedDate}
          </span>
        )}
      </div>

      <div className="task-actions">
        <button
          className="task-action-btn edit"
          onClick={(e) => { e.stopPropagation(); onEdit(task); }}
          title="Edit task"
          aria-label="Edit task"
        >
          <Pencil size={15} />
        </button>
        <button
          className="task-action-btn delete"
          onClick={handleDelete}
          title="Delete task"
          aria-label="Delete task"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
