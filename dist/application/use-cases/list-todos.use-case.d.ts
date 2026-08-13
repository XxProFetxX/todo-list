import { Todo } from '../../domain/entities/todo.entity';
import { TodoRepository } from '../../domain/repositories/todo.repository';
export interface ListTodosFilter {
    overdue?: boolean;
}
export declare class ListTodosUseCase {
    private readonly todoRepository;
    constructor(todoRepository: TodoRepository);
    execute(filter?: ListTodosFilter): Promise<Todo[]>;
}
