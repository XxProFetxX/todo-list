import { Todo } from '../../domain/entities/todo.entity';
import { TodoRepository } from '../../domain/repositories/todo.repository';
import { CreateTodoDto } from '../dtos/create-todo.dto';
export declare class CreateTodoUseCase {
    private readonly todoRepository;
    constructor(todoRepository: TodoRepository);
    execute(dto: CreateTodoDto): Promise<Todo>;
}
