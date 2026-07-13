import { Todo } from '../../domain/entities/todo.entity';
import { TodoRepository } from '../../domain/repositories/todo.repository';
export declare class InMemoryTodoRepository implements TodoRepository {
    private readonly todos;
    save(todo: Todo): Promise<Todo>;
    findAll(): Promise<Todo[]>;
    findById(id: string): Promise<Todo | null>;
    delete(id: string): Promise<void>;
}
