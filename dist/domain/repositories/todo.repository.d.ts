import { Todo } from '../entities/todo.entity';
export interface TodoRepository {
    save(todo: Todo): Promise<Todo>;
    findAll(): Promise<Todo[]>;
    findById(id: string): Promise<Todo | null>;
    delete(id: string): Promise<void>;
}
export declare const TODO_REPOSITORY: unique symbol;
