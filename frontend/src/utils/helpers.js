import { format, isToday, isTomorrow, isPast, parseISO } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return null;
  const d = typeof date === 'string' ? parseISO(date) : date;
  if (isToday(d)) return 'Today';
  if (isTomorrow(d)) return 'Tomorrow';
  return format(d, 'MMM d, yyyy');
};

export const isOverdue = (dueDate, completed) => {
  if (!dueDate || completed) return false;
  const d = typeof dueDate === 'string' ? parseISO(dueDate) : dueDate;
  return isPast(d);
};

export const getPriorityColor = (priority) => {
  switch (priority) {
    case 'High': return 'var(--priority-high)';
    case 'Medium': return 'var(--priority-medium)';
    case 'Low': return 'var(--priority-low)';
    default: return 'var(--primary)';
  }
};

export const getPriorityClass = (priority) => {
  switch (priority) {
    case 'High': return 'high';
    case 'Medium': return 'medium';
    case 'Low': return 'low';
    default: return 'medium';
  }
};

export const getInitials = (name) => {
  if (!name) return '?';
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
};

export const getErrorMessage = (error) => {
  return error?.response?.data?.message || error?.message || 'An unexpected error occurred.';
};
