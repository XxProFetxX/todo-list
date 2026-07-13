import { Todo } from '../../domain/entities/todo.entity';
import { TodoRepository } from '../../domain/repositories/todo.repository';
export declare class GetTodoUseCase {
    private readonly todoRepository;
    constructor(todoRepository: TodoRepository);
    execute(id: string): Promise<Todo>;
}
