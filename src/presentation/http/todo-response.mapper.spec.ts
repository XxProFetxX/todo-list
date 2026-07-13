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
      isOverdue: false,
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

  it('includes dueDate and isOverdue set to false when dueDate is in the future', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate: new Date('2999-01-01') });

    const response = toTodoResponse(todo);

    expect(response.dueDate).toBe(todo.dueDate);
    expect(response.isOverdue).toBe(false);
  });

  it('sets isOverdue to true when dueDate is in the past and the todo is not completed', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk', dueDate: new Date('2000-01-01') });

    const response = toTodoResponse(todo);

    expect(response.isOverdue).toBe(true);
  });

  it('leaves dueDate undefined and isOverdue false when there is no dueDate', () => {
    const todo = new Todo({ id: '1', title: 'Buy milk' });

    const response = toTodoResponse(todo);

    expect(response.dueDate).toBeUndefined();
    expect(response.isOverdue).toBe(false);
  });
});
