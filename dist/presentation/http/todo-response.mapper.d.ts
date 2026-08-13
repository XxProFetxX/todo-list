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
export declare function toTodoResponse(todo: Todo): TodoResponse;
