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

  it('returns only overdue, non-completed todos when filter.overdue is true', async () => {
    const overdueTodo = new Todo({
      id: '1',
      title: 'Overdue',
      dueDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
    });
    const completedOverdueTodo = new Todo({
      id: '2',
      title: 'Completed overdue',
      dueDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
      completed: true,
    });
    const futureTodo = new Todo({
      id: '3',
      title: 'Future',
      dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });
    const noDueDateTodo = new Todo({ id: '4', title: 'No due date' });
    repository.findAll.mockResolvedValue([overdueTodo, completedOverdueTodo, futureTodo, noDueDateTodo]);

    const result = await useCase.execute({ overdue: true });

    expect(result).toEqual([overdueTodo]);
  });

  it('returns all todos when filter.overdue is not provided', async () => {
    const todos = [new Todo({ id: '1', title: 'A' }), new Todo({ id: '2', title: 'B' })];
    repository.findAll.mockResolvedValue(todos);

    const result = await useCase.execute(undefined);

    expect(result).toBe(todos);
  });
});
