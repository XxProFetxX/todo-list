import { Todo } from '../../domain/entities/todo.entity';

export interface TodoResponse {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  dueDate?: Date;
  isOverdue: boolean;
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
    createdAt: todo.createdAt,
    dueDate: todo.dueDate,
    isOverdue: todo.isOverdue(),
  };
}
