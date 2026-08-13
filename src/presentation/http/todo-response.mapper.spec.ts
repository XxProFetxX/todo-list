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
      dueDate: undefined,
      overdue: false,
      createdAt: todo.createdAt,
    });
  });

  it('includes dueDate and marks overdue todos', () => {
    const dueDate = new Date(Date.now() - 1000);
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate });

    const response = toTodoResponse(todo);

    expect(response.dueDate).toEqual(dueDate);
    expect(response.overdue).toBe(true);
  });

  it('never marks a completed todo as overdue', () => {
    const dueDate = new Date(Date.now() - 1000);
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate, completed: true });

    const response = toTodoResponse(todo);

    expect(response.overdue).toBe(false);
  });

  it('survives JSON serialization with all fields present', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });

    const response = toTodoResponse(todo);
    const parsed = JSON.parse(JSON.stringify(response));

    expect(parsed.title).toBe('Buy milk');
    expect(parsed.completed).toBe(false);
    expect(parsed.id).toBe('1');
  });
});
