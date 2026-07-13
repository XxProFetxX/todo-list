import { Todo } from './todo.entity';
import { InvalidTodoTitleError } from '../errors/invalid-todo-title.error';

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

  it('throws InvalidTodoTitleError when title is empty', () => {
    expect(() => new Todo({ id: '1', title: '' })).toThrow(InvalidTodoTitleError);
    expect(() => new Todo({ id: '1', title: '' })).toThrow('Title must not be empty');
  });

  it('throws InvalidTodoTitleError when title is only whitespace', () => {
    expect(() => new Todo({ id: '1', title: '   ' })).toThrow(InvalidTodoTitleError);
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

  it('throws InvalidTodoTitleError when updateDetails receives an empty title', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });

    expect(() => todo.updateDetails({ title: '   ' })).toThrow(InvalidTodoTitleError);
  });

  it('accepts an optional dueDate', () => {
    const dueDate = new Date('2999-01-01');
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate });

    expect(todo.dueDate).toBe(dueDate);
  });

  it('updates dueDate via updateDetails', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });
    const dueDate = new Date('2999-01-01');

    todo.updateDetails({ dueDate });

    expect(todo.dueDate).toBe(dueDate);
  });

  describe('isOverdue', () => {
    it('returns false when there is no dueDate', () => {
      const todo = new Todo({ id: '1', title: 'Buy milk' });

      expect(todo.isOverdue()).toBe(false);
    });

    it('returns false when dueDate is in the future', () => {
      const todo = new Todo({ id: '1', title: 'Buy milk', dueDate: new Date('2999-01-01') });

      expect(todo.isOverdue()).toBe(false);
    });

    it('returns true when dueDate is in the past and the todo is not completed', () => {
      const todo = new Todo({ id: '1', title: 'Buy milk', dueDate: new Date('2000-01-01') });

      expect(todo.isOverdue()).toBe(true);
    });

    it('returns false when dueDate is in the past but the todo is completed', () => {
      const todo = new Todo({
        id: '1',
        title: 'Buy milk',
        dueDate: new Date('2000-01-01'),
        completed: true,
      });

      expect(todo.isOverdue()).toBe(false);
    });
  });
});
