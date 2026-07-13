import { Todo } from '../../domain/entities/todo.entity';
import { TodoRepository } from '../../domain/repositories/todo.repository';
import { UpdateTodoDto } from '../dtos/update-todo.dto';
export declare class UpdateTodoUseCase {
    private readonly todoRepository;
    constructor(todoRepository: TodoRepository);
    execute(id: string, dto: UpdateTodoDto): Promise<Todo>;
}
