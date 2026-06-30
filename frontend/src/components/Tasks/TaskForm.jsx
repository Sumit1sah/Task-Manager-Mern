import { useState } from 'react';
import { useTasks } from '../../context/TaskContext';
import { getErrorMessage } from '../../utils/helpers';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const defaultForm = { title: '', description: '', priority: 'Medium', dueDate: '' };

const TaskForm = ({ task = null, onSuccess, onCancel }) => {
  const { createTask, updateTask } = useTasks();
  const isEditing = Boolean(task);

  const [form, setForm] = useState(() => {
    if (task) {
      return {
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || 'Medium',
        dueDate: task.dueDate ? format(new Date(task.dueDate), 'yyyy-MM-dd') : '',
      };
    }
    return { ...defaultForm };
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    else if (form.title.trim().length > 100) errs.title = 'Title cannot exceed 100 characters';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSubmitting(true);
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
        dueDate: form.dueDate || null,
      };

      if (isEditing) {
        await updateTask(task._id, payload);
      } else {
        await createTask(payload);
      }
      onSuccess?.();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Title */}
      <div className="form-group">
        <label className="form-label" htmlFor="task-title">Title *</label>
        <input
          id="task-title"
          name="title"
          type="text"
          className={`form-input ${errors.title ? 'error' : ''}`}
          placeholder="What needs to be done?"
          value={form.title}
          onChange={handleChange}
          maxLength={100}
          autoFocus
        />
        {errors.title && <p className="form-error">{errors.title}</p>}
      </div>

      {/* Description */}
      <div className="form-group">
        <label className="form-label" htmlFor="task-description">Description</label>
        <textarea
          id="task-description"
          name="description"
          className="form-input"
          placeholder="Add details (optional)..."
          value={form.description}
          onChange={handleChange}
          maxLength={500}
          rows={3}
        />
      </div>

      {/* Priority + Due Date */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="form-label" htmlFor="task-priority">Priority</label>
          <select
            id="task-priority"
            name="priority"
            className="priority-select"
            value={form.priority}
            onChange={handleChange}
          >
            <option value="Low">🟢 Low</option>
            <option value="Medium">🟡 Medium</option>
            <option value="High">🔴 High</option>
          </select>
        </div>

        <div className="form-group" style={{ margin: 0 }}>
          <label className="form-label" htmlFor="task-duedate">Due Date</label>
          <input
            id="task-duedate"
            name="dueDate"
            type="date"
            className="form-input"
            value={form.dueDate}
            onChange={handleChange}
            style={{ colorScheme: 'dark' }}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="modal-footer">
        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting} id="task-submit-btn">
          {submitting ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
              {isEditing ? 'Updating...' : 'Creating...'}
            </span>
          ) : (
            isEditing ? '✓ Update Task' : '+ Create Task'
          )}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
