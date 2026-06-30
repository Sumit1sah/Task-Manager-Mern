import { useEffect } from 'react';
import TaskForm from './TaskForm';
import { X } from 'lucide-react';

const TaskModal = ({ task = null, onClose }) => {
  const isEditing = Boolean(task);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick} role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">
            {isEditing ? '✏️ Edit Task' : '✨ New Task'}
          </h2>
          <button
            className="btn btn-ghost"
            onClick={onClose}
            aria-label="Close modal"
            id="modal-close-btn"
          >
            <X size={20} />
          </button>
        </div>

        <TaskForm
          task={task}
          onSuccess={onClose}
          onCancel={onClose}
        />
      </div>
    </div>
  );
};

export default TaskModal;
