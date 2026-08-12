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

  it('includes dueDate and overdue: true for a past, incomplete dueDate', () => {
    const pastDate = new Date(Date.now() - 1000 * 60 * 60);
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate: pastDate });

    const response = toTodoResponse(todo);

    expect(response.dueDate).toBe(pastDate);
    expect(response.overdue).toBe(true);
  });

  it('reports overdue: false for a completed todo even with a past dueDate', () => {
    const pastDate = new Date(Date.now() - 1000 * 60 * 60);
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate: pastDate, completed: true });

    const response = toTodoResponse(todo);

    expect(response.overdue).toBe(false);
  });
});
