import { useTasks } from '../../context/TaskContext';
import { Search, SlidersHorizontal, Trash2 } from 'lucide-react';
import { useCallback, useState } from 'react';

const STATUS_FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Completed', value: 'completed' },
];

const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Oldest', value: 'oldest' },
  { label: 'Priority', value: 'priority' },
  { label: 'Due Date', value: 'dueDate' },
];

const TaskFilters = ({ onAddTask }) => {
  const { filters, updateFilters, deleteCompleted, stats } = useTasks();
  const [searchVal, setSearchVal] = useState(filters.search || '');

  // Debounced search
  const handleSearch = useCallback((e) => {
    const val = e.target.value;
    setSearchVal(val);
    clearTimeout(window._searchTimer);
    window._searchTimer = setTimeout(() => {
      updateFilters({ search: val });
    }, 350);
  }, [updateFilters]);

  const handleDeleteCompleted = async () => {
    if (stats.completed === 0) return;
    if (window.confirm(`Delete ${stats.completed} completed task(s)?`)) {
      await deleteCompleted();
    }
  };

  return (
    <div className="filters-bar">
      {/* Search */}
      <div className="search-wrapper">
        <Search size={16} className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks..."
          value={searchVal}
          onChange={handleSearch}
          id="task-search"
        />
      </div>

      {/* Status filter */}
      <div className="filter-group">
        {STATUS_FILTERS.map(({ label, value }) => (
          <button
            key={value}
            className={`filter-btn ${filters.status === value ? 'active' : ''}`}
            onClick={() => updateFilters({ status: value })}
            id={`filter-${value}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <SlidersHorizontal size={15} color="var(--text-muted)" />
        <select
          className="sort-select"
          value={filters.sort}
          onChange={(e) => updateFilters({ sort: e.target.value })}
          id="sort-select"
        >
          {SORT_OPTIONS.map(({ label, value }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      {/* Actions */}
      <div className="filters-actions">
        {stats.completed > 0 && (
          <button
            className="btn btn-danger btn-sm"
            onClick={handleDeleteCompleted}
            title="Delete all completed tasks"
            id="delete-completed-btn"
          >
            <Trash2 size={14} />
            Clear Completed
          </button>
        )}
        <button className="btn btn-primary btn-sm" onClick={onAddTask} id="add-task-btn">
          + New Task
        </button>
      </div>
    </div>
  );
};

export default TaskFilters;
