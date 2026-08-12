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

  it('accepts an optional dueDate', () => {
    const dueDate = new Date('2030-01-01T00:00:00.000Z');
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate });

    expect(todo.dueDate).toBe(dueDate);
  });

  describe('isOverdue', () => {
    it('returns false when there is no dueDate', () => {
      const todo = new Todo({ id: '1', title: 'Buy milk' });

      expect(todo.isOverdue()).toBe(false);
    });

    it('returns true when dueDate is in the past and the todo is not completed', () => {
      const pastDate = new Date(Date.now() - 1000 * 60 * 60);
      const todo = new Todo({ id: '1', title: 'Buy milk', dueDate: pastDate });

      expect(todo.isOverdue()).toBe(true);
    });

    it('returns false when dueDate is in the future', () => {
      const futureDate = new Date(Date.now() + 1000 * 60 * 60);
      const todo = new Todo({ id: '1', title: 'Buy milk', dueDate: futureDate });

      expect(todo.isOverdue()).toBe(false);
    });

    it('returns false when the todo is completed, even if dueDate has passed', () => {
      const pastDate = new Date(Date.now() - 1000 * 60 * 60);
      const todo = new Todo({ id: '1', title: 'Buy milk', dueDate: pastDate, completed: true });

      expect(todo.isOverdue()).toBe(false);
    });
  });

  describe('updateDetails with dueDate', () => {
    it('sets the dueDate when provided', () => {
      const todo = new Todo({ id: '1', title: 'Buy milk' });
      const dueDate = new Date('2030-01-01T00:00:00.000Z');

      todo.updateDetails({ dueDate });

      expect(todo.dueDate).toBe(dueDate);
    });

    it('keeps the current dueDate when updateDetails receives undefined', () => {
      const dueDate = new Date('2030-01-01T00:00:00.000Z');
      const todo = new Todo({ id: '1', title: 'Buy milk', dueDate });

      todo.updateDetails({});

      expect(todo.dueDate).toBe(dueDate);
    });
  });
});
