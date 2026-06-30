import { useTasks } from '../../context/TaskContext';
import { CheckCircle2, Clock, AlertTriangle, ListTodo } from 'lucide-react';

const statConfig = [
  {
    key: 'total',
    label: 'Total Tasks',
    Icon: ListTodo,
    color: 'var(--stat-total)',
    bg: 'rgba(99, 102, 241, 0.12)',
  },
  {
    key: 'completed',
    label: 'Completed',
    Icon: CheckCircle2,
    color: 'var(--stat-completed)',
    bg: 'rgba(16, 185, 129, 0.12)',
  },
  {
    key: 'pending',
    label: 'Pending',
    Icon: Clock,
    color: 'var(--stat-pending)',
    bg: 'rgba(245, 158, 11, 0.12)',
  },
  {
    key: 'overdue',
    label: 'Overdue',
    Icon: AlertTriangle,
    color: 'var(--stat-overdue)',
    bg: 'rgba(239, 68, 68, 0.12)',
  },
];

const TaskStats = () => {
  const { stats } = useTasks();

  return (
    <div className="stats-grid">
      {statConfig.map(({ key, label, Icon, color, bg }) => (
        <div
          key={key}
          className="stat-card"
          style={{ '--stat-color': color, '--stat-bg': bg }}
        >
          <div className="stat-icon">
            <Icon size={22} color={color} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats[key] ?? 0}</div>
            <div className="stat-label">{label}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskStats;
