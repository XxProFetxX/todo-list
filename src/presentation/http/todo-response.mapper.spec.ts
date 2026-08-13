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

  it('includes overdue: true when dueDate is in the past and the todo is not completed', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate: new Date(Date.now() - 1000 * 60) });

    const response = toTodoResponse(todo);

    expect(response.overdue).toBe(true);
    expect(response.dueDate).toBe(todo.dueDate);
  });

  it('includes overdue: false when dueDate is in the past but the todo is completed', () => {
    const todo = new Todo({
      id: '1',
      title: 'Buy milk',
      dueDate: new Date(Date.now() - 1000 * 60),
      completed: true,
    });

    const response = toTodoResponse(todo);

    expect(response.overdue).toBe(false);
  });
});
