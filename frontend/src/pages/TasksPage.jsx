import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskStats from '../components/Tasks/TaskStats';
import TaskFilters from '../components/Tasks/TaskFilters';
import TaskCard from '../components/Tasks/TaskCard';
import TaskModal from '../components/Tasks/TaskModal';
import Loader from '../components/UI/Loader';
import { ClipboardList, Plus } from 'lucide-react';

const TasksPage = () => {
  const { tasks, loading } = useTasks();
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTask(null);
  };

  return (
    <div className="app-layout">
      <div className="main-content">
        {/* Header */}
        <div className="page-header">
          <div>
            <h1 className="page-title">My Tasks</h1>
            <p className="page-subtitle">Manage and track all your tasks in one place.</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
            id="tasks-page-add-btn"
          >
            <Plus size={18} />
            New Task
          </button>
        </div>

        {/* Stats Summary */}
        <TaskStats />

        {/* Filters */}
        <TaskFilters onAddTask={() => setShowModal(true)} />

        {/* Tasks Header */}
        <div className="tasks-header">
          <span className="tasks-count">
            {loading ? 'Loading...' : `${tasks.length} task${tasks.length !== 1 ? 's' : ''} found`}
          </span>
        </div>

        {/* Task List */}
        {loading ? (
          <Loader />
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <ClipboardList size={36} color="var(--text-muted)" />
            </div>
            <h3>No tasks found</h3>
            <p>Try adjusting your filters or create a new task</p>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              <Plus size={16} />
              Create Task
            </button>
          </div>
        ) : (
          <div className="tasks-grid">
            {tasks.map((task) => (
              <TaskCard key={task._id} task={task} onEdit={handleEdit} />
            ))}
          </div>
        )}
      </div>

      {/* Task Modal */}
      {showModal && (
        <TaskModal task={editingTask} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default TasksPage;
