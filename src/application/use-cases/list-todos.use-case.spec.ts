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

  it('returns only overdue, incomplete todos when filters.overdue is true', async () => {
    const pastDate = new Date(Date.now() - 1000 * 60 * 60);
    const futureDate = new Date(Date.now() + 1000 * 60 * 60);
    const overdue = new Todo({ id: '1', title: 'Overdue', dueDate: pastDate });
    const notOverdueFuture = new Todo({ id: '2', title: 'Future', dueDate: futureDate });
    const completedOverdue = new Todo({ id: '3', title: 'Completed', dueDate: pastDate, completed: true });
    const noDueDate = new Todo({ id: '4', title: 'No due date' });
    repository.findAll.mockResolvedValue([overdue, notOverdueFuture, completedOverdue, noDueDate]);

    const result = await useCase.execute({ overdue: true });

    expect(result).toEqual([overdue]);
  });

  it('returns all todos when no filter is passed', async () => {
    const todos = [new Todo({ id: '1', title: 'A' }), new Todo({ id: '2', title: 'B' })];
    repository.findAll.mockResolvedValue(todos);

    const result = await useCase.execute();

    expect(result).toBe(todos);
  });
});
