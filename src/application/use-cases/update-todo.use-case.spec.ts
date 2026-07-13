import { createMockTodoRepository, MockTodoRepository } from '../../domain/repositories/todo.repository.mock';
import { Todo } from '../../domain/entities/todo.entity';
import { TodoNotFoundError } from '../../domain/errors/todo-not-found.error';
import { UpdateTodoUseCase } from './update-todo.use-case';

describe('UpdateTodoUseCase', () => {
  let repository: MockTodoRepository;
  let useCase: UpdateTodoUseCase;

  beforeEach(() => {
    repository = createMockTodoRepository();
    repository.save.mockImplementation(async (todo) => todo);
    useCase = new UpdateTodoUseCase(repository);
  });

  it('updates title and description and persists the change', async () => {
    const todo = new Todo({ id: '1', title: 'Old title' });
    repository.findById.mockResolvedValue(todo);

    const result = await useCase.execute('1', { title: 'New title', description: 'New desc' });

    expect(result.title).toBe('New title');
    expect(result.description).toBe('New desc');
    expect(repository.save).toHaveBeenCalledWith(todo);
  });

  it('throws TodoNotFoundError when the todo does not exist', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(useCase.execute('missing', { title: 'X' })).rejects.toThrow(TodoNotFoundError);
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('converts the dueDate ISO string to a Date and persists the change', async () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });
    repository.findById.mockResolvedValue(todo);

    const result = await useCase.execute('1', { dueDate: '2999-01-01T00:00:00.000Z' });

    expect(result.dueDate).toBeInstanceOf(Date);
    expect(result.dueDate?.toISOString()).toBe('2999-01-01T00:00:00.000Z');
  });

  it('keeps the current dueDate when it is not provided in the update', async () => {
    const dueDate = new Date('2999-01-01T00:00:00.000Z');
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate });
    repository.findById.mockResolvedValue(todo);

    const result = await useCase.execute('1', { title: 'New title' });

    expect(result.dueDate).toBe(dueDate);
  });
});
