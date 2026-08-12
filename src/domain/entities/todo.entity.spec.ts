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
    const dueDate = new Date('2099-01-01T00:00:00.000Z');
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate });

    expect(todo.dueDate).toEqual(dueDate);
  });

  it('has no dueDate by default', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });

    expect(todo.dueDate).toBeUndefined();
  });

  describe('isOverdue', () => {
    it('is not overdue when there is no dueDate', () => {
      const todo = new Todo({ id: '1', title: 'Buy milk' });

      expect(todo.isOverdue()).toBe(false);
    });

    it('is not overdue when dueDate is in the future', () => {
      const dueDate = new Date(Date.now() + 24 * 60 * 60 * 1000);
      const todo = new Todo({ id: '1', title: 'Buy milk', dueDate });

      expect(todo.isOverdue()).toBe(false);
    });

    it('is overdue when dueDate is in the past and the todo is not completed', () => {
      const dueDate = new Date(Date.now() - 24 * 60 * 60 * 1000);
      const todo = new Todo({ id: '1', title: 'Buy milk', dueDate });

      expect(todo.isOverdue()).toBe(true);
    });

    it('is never overdue when the todo is completed, even if dueDate has passed', () => {
      const dueDate = new Date(Date.now() - 24 * 60 * 60 * 1000);
      const todo = new Todo({ id: '1', title: 'Buy milk', dueDate, completed: true });

      expect(todo.isOverdue()).toBe(false);
    });
  });

  it('sets dueDate via updateDetails', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });
    const dueDate = new Date('2099-01-01T00:00:00.000Z');

    todo.updateDetails({ dueDate });

    expect(todo.dueDate).toEqual(dueDate);
  });

  it('changes an existing dueDate via updateDetails', () => {
    const originalDueDate = new Date('2099-01-01T00:00:00.000Z');
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate: originalDueDate });
    const newDueDate = new Date('2099-06-01T00:00:00.000Z');

    todo.updateDetails({ dueDate: newDueDate });

    expect(todo.dueDate).toEqual(newDueDate);
  });

  it('keeps current dueDate when updateDetails receives an undefined dueDate field', () => {
    const dueDate = new Date('2099-01-01T00:00:00.000Z');
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate });

    todo.updateDetails({});

    expect(todo.dueDate).toEqual(dueDate);
  });
});
