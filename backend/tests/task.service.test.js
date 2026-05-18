const taskService = require('../services/task.service');

const mockPrisma = {
  task: {
    findUnique: jest.fn(),
    findMany: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn()
  }
};

describe('taskService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should list tasks with filters', async () => {
    mockPrisma.task.findMany.mockResolvedValue([{ id: '1', title: 'Test', userId: 'user-1' }]);
    const tasks = await taskService.list(mockPrisma, 'user-1', { status: 'todo', priority: 'low' });
    expect(mockPrisma.task.findMany).toHaveBeenCalledWith({
      where: { userId: 'user-1', status: 'TODO', priority: 'LOW' },
      orderBy: { updatedAt: 'desc' }
    });
    expect(tasks).toEqual([{ id: '1', title: 'Test', userId: 'user-1' }]);
  });

  it('should create a task with normalized values', async () => {
    const taskData = { title: 'New task', description: 'Desc', status: 'DONE', priority: 'HIGH', dueDate: '2026-01-01T00:00:00.000Z' };
    mockPrisma.task.create.mockResolvedValue({ id: '2', ...taskData, userId: 'user-2' });
    const task = await taskService.create(mockPrisma, 'user-2', taskData);
    expect(mockPrisma.task.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        title: 'New task',
        status: 'DONE',
        priority: 'HIGH',
        userId: 'user-2'
      })
    });
    expect(task.id).toBe('2');
  });

  it('should throw 404 when fetching a missing task', async () => {
    mockPrisma.task.findUnique.mockResolvedValue(null);
    await expect(taskService.get(mockPrisma, 'user-1', 'missing')).rejects.toMatchObject({ status: 404 });
  });
});
