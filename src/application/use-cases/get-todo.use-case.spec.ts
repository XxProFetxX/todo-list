import { createMockTodoRepository, MockTodoRepository } from '../../domain/repositories/todo.repository.mock';
import { Todo } from '../../domain/entities/todo.entity';
import { TodoNotFoundError } from '../../domain/errors/todo-not-found.error';
import { GetTodoUseCase } from './get-todo.use-case';

describe('GetTodoUseCase', () => {
  let repository: MockTodoRepository;
  let useCase: GetTodoUseCase;

  beforeEach(() => {
    repository = createMockTodoRepository();
    useCase = new GetTodoUseCase(repository);
  });

  it('returns the todo when it exists', async () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });
    repository.findById.mockResolvedValue(todo);

    const result = await useCase.execute('1');

    expect(result).toBe(todo);
    expect(repository.findById).toHaveBeenCalledWith('1');
  });

  it('throws TodoNotFoundError when the todo does not exist', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(useCase.execute('missing')).rejects.toThrow(TodoNotFoundError);
  });
});
