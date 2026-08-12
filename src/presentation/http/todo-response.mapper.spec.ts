import { Todo } from '../../domain/entities/todo.entity';
import { toTodoResponse } from './todo-response.mapper';

describe('toTodoResponse', () => {
  it('maps a Todo entity to a plain serializable object', () => {
    const todo = new Todo({
      id: '1',
      title: 'Buy milk',
      description: '2 liters',
      completed: true,
    });

    const response = toTodoResponse(todo);

    expect(response).toEqual({
      id: '1',
      title: 'Buy milk',
      description: '2 liters',
      completed: true,
      createdAt: todo.createdAt,
      dueDate: undefined,
      overdue: false,
    });
  });

  it('survives JSON serialization with all fields present', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });

    const response = toTodoResponse(todo);
    const parsed = JSON.parse(JSON.stringify(response));

    expect(parsed.title).toBe('Buy milk');
    expect(parsed.completed).toBe(false);
    expect(parsed.id).toBe('1');
  });

  it('maps dueDate and marks overdue: true for a past dueDate that is not completed', () => {
    const dueDate = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate });

    const response = toTodoResponse(todo);

    expect(response.dueDate).toEqual(dueDate);
    expect(response.overdue).toBe(true);
  });

  it('marks overdue: false when there is no dueDate', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });

    const response = toTodoResponse(todo);

    expect(response.dueDate).toBeUndefined();
    expect(response.overdue).toBe(false);
  });

  it('marks overdue: false for a completed todo, even with a past dueDate', () => {
    const dueDate = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate, completed: true });

    const response = toTodoResponse(todo);

    expect(response.overdue).toBe(false);
  });
});
