import { Todo } from './todo.entity';

describe('Todo entity', () => {
  it('creates a todo with the given id and title, defaulting completed to false', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });

    expect(todo.id).toBe('1');
    expect(todo.title).toBe('Buy milk');
    expect(todo.description).toBeUndefined();
    expect(todo.completed).toBe(false);
    expect(todo.createdAt).toBeInstanceOf(Date);
  });

  it('accepts an optional description', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk', description: '2 liters' });

    expect(todo.description).toBe('2 liters');
  });

  it('throws when title is empty', () => {
    expect(() => new Todo({ id: '1', title: '' })).toThrow('Title must not be empty');
  });

  it('throws when title is only whitespace', () => {
    expect(() => new Todo({ id: '1', title: '   ' })).toThrow('Title must not be empty');
  });

  it('toggles completed from false to true and back', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });

    todo.toggleCompleted();
    expect(todo.completed).toBe(true);

    todo.toggleCompleted();
    expect(todo.completed).toBe(false);
  });

  it('updates title and description via updateDetails', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });

    todo.updateDetails({ title: 'Buy bread', description: 'whole wheat' });

    expect(todo.title).toBe('Buy bread');
    expect(todo.description).toBe('whole wheat');
  });

  it('keeps current title/description when updateDetails receives undefined fields', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk', description: '2 liters' });

    todo.updateDetails({});

    expect(todo.title).toBe('Buy milk');
    expect(todo.description).toBe('2 liters');
  });

  it('throws when updateDetails receives an empty title', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });

    expect(() => todo.updateDetails({ title: '   ' })).toThrow('Title must not be empty');
  });
});
