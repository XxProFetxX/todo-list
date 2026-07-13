import { createMockTodoRepository, MockTodoRepository } from '../../domain/repositories/todo.repository.mock';
import { Todo } from '../../domain/entities/todo.entity';
import { TodoNotFoundError } from '../../domain/errors/todo-not-found.error';
import { DeleteTodoUseCase } from './delete-todo.use-case';

describe('DeleteTodoUseCase', () => {
  let repository: MockTodoRepository;
  let useCase: DeleteTodoUseCase;

  beforeEach(() => {
    repository = createMockTodoRepository();
    useCase = new DeleteTodoUseCase(repository);
  });

  it('deletes the todo when it exists', async () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });
    repository.findById.mockResolvedValue(todo);

    await useCase.execute('1');

    expect(repository.delete).toHaveBeenCalledWith('1');
  });

  it('throws TodoNotFoundError when the todo does not exist', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(useCase.execute('missing')).rejects.toThrow(TodoNotFoundError);
    expect(repository.delete).not.toHaveBeenCalled();
  });
});
