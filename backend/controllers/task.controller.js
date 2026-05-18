const taskService = require('../services/task.service');
const { taskCreateSchema, taskUpdateSchema } = require('../utils/validation.util');

const getTasks = async (req, res, next) => {
  try {
    const tasks = await taskService.list(req.app.locals.prisma, req.user.id, req.query);
    res.json({ tasks });
  } catch (error) {
    next(error);
  }
};

const getTask = async (req, res, next) => {
  try {
    const task = await taskService.get(req.app.locals.prisma, req.user.id, req.params.id);
    res.json({ task });
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const payload = taskCreateSchema.parse(req.body);
    const task = await taskService.create(req.app.locals.prisma, req.user.id, payload);
    req.app.locals.io.to('tasks').emit('taskUpdated', { action: 'created', task });
    res.status(201).json({ task });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const payload = taskUpdateSchema.parse(req.body);
    const task = await taskService.update(req.app.locals.prisma, req.user.id, req.params.id, payload);
    req.app.locals.io.to('tasks').emit('taskUpdated', { action: 'updated', task });
    res.json({ task });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    await taskService.remove(req.app.locals.prisma, req.user.id, req.params.id);
    req.app.locals.io.to('tasks').emit('taskUpdated', { action: 'deleted', id: req.params.id });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };
