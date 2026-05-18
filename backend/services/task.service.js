/**
 * @typedef {import('@prisma/client').PrismaClient} PrismaClient
 */

/**
 * List tasks for a user with optional status and priority filters.
 * @param {PrismaClient} prisma
 * @param {string} userId
 * @param {Record<string, any>} query
 */
const list = async (prisma, userId, query) => {
  const where = { userId };
  if (query.status) {
    where.status = query.status.toUpperCase();
  }
  if (query.priority) {
    where.priority = query.priority.toUpperCase();
  }
  return prisma.task.findMany({
    where,
    orderBy: { updatedAt: 'desc' }
  });
};

/**
 * Fetch a single task and enforce ownership.
 * @param {PrismaClient} prisma
 * @param {string} userId
 * @param {string} id
 */
const get = async (prisma, userId, id) => {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task || task.userId !== userId) {
    const error = new Error('Task not found');
    error.status = 404;
    throw error;
  }
  return task;
};

/**
 * Create a new task for the authenticated user.
 * @param {PrismaClient} prisma
 * @param {string} userId
 * @param {object} data
 */
const create = async (prisma, userId, data) => {
  return prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      status: data.status || 'TODO',
      priority: data.priority || 'MEDIUM',
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
      userId
    }
  });
};

/**
 * Update an existing task.
 * @param {PrismaClient} prisma
 * @param {string} userId
 * @param {string} id
 * @param {object} data
 */
const update = async (prisma, userId, id, data) => {
  const existing = await get(prisma, userId, id);
  return prisma.task.update({
    where: { id },
    data: {
      title: data.title ?? existing.title,
      description: data.description ?? existing.description,
      status: data.status ? data.status.toUpperCase() : existing.status,
      priority: data.priority ? data.priority.toUpperCase() : existing.priority,
      dueDate: data.dueDate ? new Date(data.dueDate) : data.dueDate === null ? null : existing.dueDate
    }
  });
};

/**
 * Delete a task owned by the user.
 * @param {PrismaClient} prisma
 * @param {string} userId
 * @param {string} id
 */
const remove = async (prisma, userId, id) => {
  await get(prisma, userId, id);
  await prisma.task.delete({ where: { id } });
};

module.exports = { list, get, create, update, remove };
