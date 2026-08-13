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

  it('returns only overdue todos when filter.overdue is true', async () => {
    const overdueTodo = new Todo({ id: '1', title: 'A', dueDate: new Date(Date.now() - 1000 * 60) });
    const notOverdueTodo = new Todo({ id: '2', title: 'B' });
    repository.findAll.mockResolvedValue([overdueTodo, notOverdueTodo]);

    const result = await useCase.execute({ overdue: true });

    expect(result).toEqual([overdueTodo]);
  });

  it('returns all todos when filter.overdue is false', async () => {
    const overdueTodo = new Todo({ id: '1', title: 'A', dueDate: new Date(Date.now() - 1000 * 60) });
    const notOverdueTodo = new Todo({ id: '2', title: 'B' });
    repository.findAll.mockResolvedValue([overdueTodo, notOverdueTodo]);

    const result = await useCase.execute({ overdue: false });

    expect(result).toEqual([overdueTodo, notOverdueTodo]);
  });
});
