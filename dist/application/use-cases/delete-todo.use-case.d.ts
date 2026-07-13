import { TodoRepository } from '../../domain/repositories/todo.repository';
export declare class DeleteTodoUseCase {
    private readonly todoRepository;
    constructor(todoRepository: TodoRepository);
    execute(id: string): Promise<void>;
}
