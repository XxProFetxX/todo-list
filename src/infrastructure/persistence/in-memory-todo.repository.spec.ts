import { Todo } from '../../domain/entities/todo.entity';
import { InMemoryTodoRepository } from './in-memory-todo.repository';

describe('InMemoryTodoRepository', () => {
  let repository: InMemoryTodoRepository;

  beforeEach(() => {
    repository = new InMemoryTodoRepository();
  });

  it('starts empty', async () => {
    const todos = await repository.findAll();

    expect(todos).toEqual([]);
  });

  it('saves a todo and returns it', async () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });

    const saved = await repository.save(todo);

    expect(saved).toBe(todo);
  });

  it('finds all saved todos', async () => {
    const first = new Todo({ id: '1', title: 'A' });
    const second = new Todo({ id: '2', title: 'B' });
    await repository.save(first);
    await repository.save(second);

    const todos = await repository.findAll();

    expect(todos).toHaveLength(2);
    expect(todos).toEqual(expect.arrayContaining([first, second]));
  });

  it('finds a todo by id', async () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });
    await repository.save(todo);

    const found = await repository.findById('1');

    expect(found).toBe(todo);
  });

  it('returns null when a todo id does not exist', async () => {
    const found = await repository.findById('missing');

    expect(found).toBeNull();
  });

  it('overwrites an existing todo with the same id on save', async () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });
    await repository.save(todo);
    todo.updateDetails({ title: 'Buy bread' });
    await repository.save(todo);

    const todos = await repository.findAll();

    expect(todos).toHaveLength(1);
    expect(todos[0].title).toBe('Buy bread');
  });

  it('deletes a todo by id', async () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });
    await repository.save(todo);

    await repository.delete('1');

    expect(await repository.findById('1')).toBeNull();
  });

  it('does nothing when deleting a non-existent id', async () => {
    await expect(repository.delete('missing')).resolves.toBeUndefined();
  });
});
