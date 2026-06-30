import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import TaskStats from '../components/Tasks/TaskStats';
import TaskCard from '../components/Tasks/TaskCard';
import TaskModal from '../components/Tasks/TaskModal';
import Loader from '../components/UI/Loader';
import { Plus, ArrowRight, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

const DashboardPage = () => {
  const { user } = useAuth();
  const { tasks, loading, stats } = useTasks();
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const recentTasks = tasks.slice(0, 6);
  const overdueTasks = tasks.filter((t) => !t.completed && t.dueDate && new Date(t.dueDate) < new Date());

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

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
        {/* Page Header */}
        <div className="page-header">
          <div>
            <h1 className="page-title">{getGreeting()}, {user?.name?.split(' ')[0]}! 👋</h1>
            <p className="page-subtitle">Here's an overview of your tasks today.</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
            id="dashboard-add-task-btn"
          >
            <Plus size={18} />
            New Task
          </button>
        </div>

        {/* Stats */}
        <TaskStats />

        {/* Overdue Alert */}
        {overdueTasks.length > 0 && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.08)',
            border: '1px solid rgba(239, 68, 68, 0.25)',
            borderRadius: 'var(--radius-md)',
            padding: '14px 20px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}>
            <AlertTriangle size={18} color="var(--error)" />
            <span style={{ color: 'var(--error)', fontSize: '0.9rem', fontWeight: 500 }}>
              You have <strong>{overdueTasks.length}</strong> overdue task{overdueTasks.length > 1 ? 's' : ''}.
            </span>
            <Link to="/tasks?status=pending" style={{ marginLeft: 'auto', color: 'var(--error)', fontSize: '0.875rem', fontWeight: 600 }}>
              View →
            </Link>
          </div>
        )}

        {/* Quick Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '28px' }}>
          {/* Completion Rate */}
          <div style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', padding: '20px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <CheckCircle2 size={18} color="var(--success)" />
              <span style={{ fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Completion Rate</span>
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--success)', marginBottom: '8px' }}>
              {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
            </div>
            <div style={{ height: '6px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%`,
                background: 'linear-gradient(90deg, var(--success), #34d399)',
                borderRadius: '3px',
                transition: 'width 0.5s ease',
              }} />
            </div>
          </div>

          {/* Priority breakdown */}
          <div style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', padding: '20px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Clock size={18} color="var(--primary-light)" />
              <span style={{ fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Priority Breakdown</span>
            </div>
            {['High', 'Medium', 'Low'].map((p) => {
              const count = stats.priorities?.[p] || 0;
              const color = p === 'High' ? 'var(--priority-high)' : p === 'Medium' ? 'var(--priority-medium)' : 'var(--priority-low)';
              return (
                <div key={p} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', width: '50px' }}>{p}</span>
                  <div style={{ flex: 1, height: '4px', background: 'var(--border)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${stats.total > 0 ? (count / stats.total) * 100 : 0}%`,
                      background: color,
                      borderRadius: '2px',
                      transition: 'width 0.5s ease',
                    }} />
                  </div>
                  <span style={{ fontSize: '0.8rem', color, fontWeight: 600, width: '20px' }}>{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Tasks */}
        <div>
          <div className="tasks-header">
            <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Recent Tasks
            </h2>
            <Link to="/tasks" className="btn btn-secondary btn-sm">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <Loader />
          ) : recentTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Plus size={32} color="var(--text-muted)" />
              </div>
              <h3>No tasks yet</h3>
              <p>Create your first task to get started</p>
              <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                + Create First Task
              </button>
            </div>
          ) : (
            <div className="tasks-grid">
              {recentTasks.map((task) => (
                <TaskCard key={task._id} task={task} onEdit={handleEdit} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Task Modal */}
      {showModal && (
        <TaskModal task={editingTask} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default DashboardPage;
