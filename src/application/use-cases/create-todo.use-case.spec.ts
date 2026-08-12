import { createMockTodoRepository, MockTodoRepository } from '../../domain/repositories/todo.repository.mock';
import { Todo } from '../../domain/entities/todo.entity';
import { CreateTodoUseCase } from './create-todo.use-case';

describe('CreateTodoUseCase', () => {
  let repository: MockTodoRepository;
  let useCase: CreateTodoUseCase;

  beforeEach(() => {
    repository = createMockTodoRepository();
    repository.save.mockImplementation(async (todo) => todo);
    useCase = new CreateTodoUseCase(repository);
  });

  it('creates a Todo with the given title and persists it via the repository', async () => {
    const result = await useCase.execute({ title: 'Buy milk' });

    expect(result).toBeInstanceOf(Todo);
    expect(result.title).toBe('Buy milk');
    expect(result.completed).toBe(false);
    expect(repository.save).toHaveBeenCalledWith(result);
  });

  it('creates a Todo with an optional description', async () => {
    const result = await useCase.execute({ title: 'Buy milk', description: '2 liters' });

    expect(result.description).toBe('2 liters');
  });

  it('generates a unique id for each created todo', async () => {
    const first = await useCase.execute({ title: 'First' });
    const second = await useCase.execute({ title: 'Second' });

    expect(first.id).not.toBe(second.id);
    expect(first.id).toBeTruthy();
    expect(second.id).toBeTruthy();
  });

  it('creates a Todo with an optional dueDate parsed from the ISO string', async () => {
    const result = await useCase.execute({ title: 'Buy milk', dueDate: '2099-01-01T00:00:00.000Z' });

    expect(result.dueDate).toEqual(new Date('2099-01-01T00:00:00.000Z'));
  });

  it('creates a Todo with no dueDate when none is provided', async () => {
    const result = await useCase.execute({ title: 'Buy milk' });

    expect(result.dueDate).toBeUndefined();
  });
});
