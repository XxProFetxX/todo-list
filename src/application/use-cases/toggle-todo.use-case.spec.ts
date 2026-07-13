import { createMockTodoRepository, MockTodoRepository } from '../../domain/repositories/todo.repository.mock';
import { Todo } from '../../domain/entities/todo.entity';
import { TodoNotFoundError } from '../../domain/errors/todo-not-found.error';
import { ToggleTodoUseCase } from './toggle-todo.use-case';

describe('ToggleTodoUseCase', () => {
  let repository: MockTodoRepository;
  let useCase: ToggleTodoUseCase;

  beforeEach(() => {
    repository = createMockTodoRepository();
    repository.save.mockImplementation(async (todo) => todo);
    useCase = new ToggleTodoUseCase(repository);
  });

  it('toggles completed from false to true and persists it', async () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });
    repository.findById.mockResolvedValue(todo);

    const result = await useCase.execute('1');

    expect(result.completed).toBe(true);
    expect(repository.save).toHaveBeenCalledWith(todo);
  });

  it('toggles completed from true back to false', async () => {
    const todo = new Todo({ id: '1', title: 'Buy milk', completed: true });
    repository.findById.mockResolvedValue(todo);

    const result = await useCase.execute('1');

    expect(result.completed).toBe(false);
  });

  it('throws TodoNotFoundError when the todo does not exist', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(useCase.execute('missing')).rejects.toThrow(TodoNotFoundError);
    expect(repository.save).not.toHaveBeenCalled();
  });
});
