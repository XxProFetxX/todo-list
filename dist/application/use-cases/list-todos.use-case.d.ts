import { Todo } from '../../domain/entities/todo.entity';
import { TodoRepository } from '../../domain/repositories/todo.repository';
export interface ListTodosFilters {
    overdue?: boolean;
}
export declare class ListTodosUseCase {
    private readonly todoRepository;
    constructor(todoRepository: TodoRepository);
    execute(filters?: ListTodosFilters): Promise<Todo[]>;
}
