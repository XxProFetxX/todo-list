import { createMockTodoRepository, MockTodoRepository } from '../../domain/repositories/todo.repository.mock';
import { Todo } from '../../domain/entities/todo.entity';
import { ListTodosUseCase } from './list-todos.use-case';

describe('ListTodosUseCase', () => {
  let repository: MockTodoRepository;
  let useCase: ListTodosUseCase;

  beforeEach(() => {
    repository = createMockTodoRepository();
    useCase = new ListTodosUseCase(repository);
  });

  it('returns all todos from the repository', async () => {
    const todos = [new Todo({ id: '1', title: 'A' }), new Todo({ id: '2', title: 'B' })];
    repository.findAll.mockResolvedValue(todos);

    const result = await useCase.execute();

    expect(result).toBe(todos);
    expect(repository.findAll).toHaveBeenCalledTimes(1);
  });

  it('returns an empty array when there are no todos', async () => {
    repository.findAll.mockResolvedValue([]);

    const result = await useCase.execute();

    expect(result).toEqual([]);
  });

  describe('overdue filter', () => {
    it('returns only overdue, non-completed todos when overdue is true', async () => {
      const overdue = new Todo({ id: '1', title: 'Overdue', dueDate: new Date('2000-01-01T00:00:00.000Z') });
      const overdueButCompleted = new Todo({
        id: '2',
        title: 'Overdue but done',
        dueDate: new Date('2000-01-01T00:00:00.000Z'),
        completed: true,
      });
      const notOverdue = new Todo({ id: '3', title: 'Future', dueDate: new Date('2099-01-01T00:00:00.000Z') });
      const noDueDate = new Todo({ id: '4', title: 'No due date' });
      repository.findAll.mockResolvedValue([overdue, overdueButCompleted, notOverdue, noDueDate]);

      const result = await useCase.execute({ overdue: true });

      expect(result).toEqual([overdue]);
    });

    it('returns all todos when overdue filter is not set', async () => {
      const todos = [new Todo({ id: '1', title: 'A' }), new Todo({ id: '2', title: 'B' })];
      repository.findAll.mockResolvedValue(todos);

      const result = await useCase.execute({});

      expect(result).toBe(todos);
    });
  });
});
