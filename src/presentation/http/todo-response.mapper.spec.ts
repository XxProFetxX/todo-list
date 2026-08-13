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

  it('marks the response as overdue when the todo is overdue', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate: new Date('2000-01-01T00:00:00.000Z') });

    const response = toTodoResponse(todo);

    expect(response.overdue).toBe(true);
    expect(response.dueDate).toEqual(new Date('2000-01-01T00:00:00.000Z'));
  });

  it('never marks a completed todo as overdue', () => {
    const todo = new Todo({
      id: '1',
      title: 'Buy milk',
      dueDate: new Date('2000-01-01T00:00:00.000Z'),
      completed: true,
    });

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
