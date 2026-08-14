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

  it('returns only overdue and not-completed todos when filter.overdue is true', async () => {
    const overdue = new Todo({ id: '1', title: 'Overdue', dueDate: new Date(Date.now() - 1000) });
    const future = new Todo({ id: '2', title: 'Future', dueDate: new Date(Date.now() + 100000) });
    const completedOverdue = new Todo({
      id: '3',
      title: 'Completed overdue',
      dueDate: new Date(Date.now() - 1000),
      completed: true,
    });
    repository.findAll.mockResolvedValue([overdue, future, completedOverdue]);

    const result = await useCase.execute({ overdue: true });

    expect(result).toEqual([overdue]);
  });

  it('returns all todos when filter.overdue is false or no filter is given', async () => {
    const overdue = new Todo({ id: '1', title: 'Overdue', dueDate: new Date(Date.now() - 1000) });
    const future = new Todo({ id: '2', title: 'Future', dueDate: new Date(Date.now() + 100000) });
    repository.findAll.mockResolvedValue([overdue, future]);

    const resultWithFalseFilter = await useCase.execute({ overdue: false });
    const resultWithNoFilter = await useCase.execute();

    expect(resultWithFalseFilter).toEqual([overdue, future]);
    expect(resultWithNoFilter).toEqual([overdue, future]);
  });
});
