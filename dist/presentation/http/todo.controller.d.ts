import { CreateTodoUseCase } from '../../application/use-cases/create-todo.use-case';
import { DeleteTodoUseCase } from '../../application/use-cases/delete-todo.use-case';
import { GetTodoUseCase } from '../../application/use-cases/get-todo.use-case';
import { ListTodosUseCase } from '../../application/use-cases/list-todos.use-case';
import { ListOverdueTodosUseCase } from '../../application/use-cases/list-overdue-todos.use-case';
import { ToggleTodoUseCase } from '../../application/use-cases/toggle-todo.use-case';
import { UpdateTodoUseCase } from '../../application/use-cases/update-todo.use-case';
import { CreateTodoDto } from '../../application/dtos/create-todo.dto';
import { UpdateTodoDto } from '../../application/dtos/update-todo.dto';
import { TodoResponse } from './todo-response.mapper';
export declare class TodoController {
    private readonly createTodoUseCase;
    private readonly listTodosUseCase;
    private readonly listOverdueTodosUseCase;
    private readonly getTodoUseCase;
    private readonly updateTodoUseCase;
    private readonly deleteTodoUseCase;
    private readonly toggleTodoUseCase;
    constructor(createTodoUseCase: CreateTodoUseCase, listTodosUseCase: ListTodosUseCase, listOverdueTodosUseCase: ListOverdueTodosUseCase, getTodoUseCase: GetTodoUseCase, updateTodoUseCase: UpdateTodoUseCase, deleteTodoUseCase: DeleteTodoUseCase, toggleTodoUseCase: ToggleTodoUseCase);
    create(dto: CreateTodoDto): Promise<TodoResponse>;
    findAll(): Promise<TodoResponse[]>;
    findOverdue(): Promise<TodoResponse[]>;
    findOne(id: string): Promise<TodoResponse>;
    update(id: string, dto: UpdateTodoDto): Promise<TodoResponse>;
    toggle(id: string): Promise<TodoResponse>;
    remove(id: string): Promise<void>;
    private runOrThrowNotFound;
}
