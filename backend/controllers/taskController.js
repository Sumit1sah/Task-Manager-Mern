const Task = require('../models/Task');

// Helper: verify task ownership
const findOwnedTask = async (taskId, userId) => {
  const task = await Task.findById(taskId);
  if (!task) {
    const error = new Error('Task not found.');
    error.statusCode = 404;
    throw error;
  }
  if (task.user.toString() !== userId.toString()) {
    const error = new Error('Not authorized to access this task.');
    error.statusCode = 403;
    throw error;
  }
  return task;
};

// @desc    Get all tasks for logged-in user (with filter/search/sort)
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res, next) => {
  try {
    const { status, search, sort, priority } = req.query;

    // Build query
    const query = { user: req.user._id };

    // Filter by status
    if (status === 'completed') query.completed = true;
    else if (status === 'pending') query.completed = false;

    // Filter by priority
    if (priority && ['Low', 'Medium', 'High'].includes(priority)) {
      query.priority = priority;
    }

    // Search by title or description
    if (search && search.trim()) {
      query.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    // Sort options
    let sortOption = { createdAt: -1 }; // Default: newest
    if (sort === 'oldest') sortOption = { createdAt: 1 };
    else if (sort === 'dueDate') sortOption = { dueDate: 1, createdAt: -1 };
    else if (sort === 'newest') sortOption = { createdAt: -1 };

    let tasks = await Task.find(query).sort(sortOption).lean();

    // Custom sort for priority (High > Medium > Low), falling back to newest first
    if (sort === 'priority') {
      const priorityWeights = { High: 3, Medium: 2, Low: 1 };
      tasks.sort((a, b) => {
        const weightA = priorityWeights[a.priority] || 0;
        const weightB = priorityWeights[b.priority] || 0;
        if (weightB !== weightA) {
          return weightB - weightA;
        }
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
    }

    res.status(200).json({ success: true, count: tasks.length, tasks });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
const getTask = async (req, res, next) => {
  try {
    const task = await findOwnedTask(req.params.id, req.user._id);
    res.status(200).json({ success: true, task });
  } catch (error) {
    next(error);
  }
};

// @desc    Create task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    const task = await Task.create({
      user: req.user._id,
      title,
      description,
      priority,
      dueDate: dueDate || null,
    });

    res.status(201).json({ success: true, message: 'Task created successfully!', task });
  } catch (error) {
    next(error);
  }
};

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res, next) => {
  try {
    const task = await findOwnedTask(req.params.id, req.user._id);
    const { title, description, priority, dueDate, completed } = req.body;

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (priority !== undefined) task.priority = priority;
    if (dueDate !== undefined) task.dueDate = dueDate || null;
    if (completed !== undefined) task.completed = completed;

    await task.save();

    res.status(200).json({ success: true, message: 'Task updated successfully!', task });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res, next) => {
  try {
    const task = await findOwnedTask(req.params.id, req.user._id);
    await task.deleteOne();
    res.status(200).json({ success: true, message: 'Task deleted successfully!' });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle task completion
// @route   PATCH /api/tasks/:id/toggle
// @access  Private
const toggleTask = async (req, res, next) => {
  try {
    const task = await findOwnedTask(req.params.id, req.user._id);
    task.completed = !task.completed;
    await task.save();
    res.status(200).json({ success: true, message: `Task marked as ${task.completed ? 'completed' : 'pending'}!`, task });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete all completed tasks
// @route   DELETE /api/tasks/completed
// @access  Private
const deleteCompletedTasks = async (req, res, next) => {
  try {
    const result = await Task.deleteMany({ user: req.user._id, completed: true });
    res.status(200).json({
      success: true,
      message: `${result.deletedCount} completed task(s) deleted.`,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get task statistics
// @route   GET /api/tasks/stats
// @access  Private
const getTaskStats = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const now = new Date();

    const [total, completed, overdue] = await Promise.all([
      Task.countDocuments({ user: userId }),
      Task.countDocuments({ user: userId, completed: true }),
      Task.countDocuments({ user: userId, completed: false, dueDate: { $lt: now, $ne: null } }),
    ]);

    const pending = total - completed;

    // Priority breakdown
    const priorityBreakdown = await Task.aggregate([
      { $match: { user: userId } },
      { $group: { _id: '$priority', count: { $sum: 1 } } },
    ]);

    const priorities = { Low: 0, Medium: 0, High: 0 };
    priorityBreakdown.forEach((p) => {
      if (p._id) priorities[p._id] = p.count;
    });

    res.status(200).json({
      success: true,
      stats: { total, completed, pending, overdue, priorities },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask, toggleTask, deleteCompletedTasks, getTaskStats };
