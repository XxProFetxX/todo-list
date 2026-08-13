import { Todo } from '../../domain/entities/todo.entity';

export interface TodoResponse {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: Date;
  overdue: boolean;
  createdAt: Date;
}

/**
 * Todo exposes its mutable fields as getters, which are prototype
 * accessors and therefore NOT own-enumerable properties. Returning a Todo
 * straight out of a controller would make Express's JSON.stringify drop
 * title/description/completed. This mapper produces a plain object so the
 * HTTP response always carries the full shape.
 */
export function toTodoResponse(todo: Todo): TodoResponse {
  return {
    id: todo.id,
    title: todo.title,
    description: todo.description,
    completed: todo.completed,
    dueDate: todo.dueDate,
    overdue: todo.isOverdue(),
    createdAt: todo.createdAt,
  };
}
