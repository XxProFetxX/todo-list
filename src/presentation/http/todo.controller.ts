import { Body, Controller, Delete, Get, HttpCode, HttpStatus, NotFoundException, Param, Patch, Post } from '@nestjs/common';
import { CreateTodoUseCase } from '../../application/use-cases/create-todo.use-case';
import { DeleteTodoUseCase } from '../../application/use-cases/delete-todo.use-case';
import { GetTodoUseCase } from '../../application/use-cases/get-todo.use-case';
import { ListTodosUseCase } from '../../application/use-cases/list-todos.use-case';
import { ListOverdueTodosUseCase } from '../../application/use-cases/list-overdue-todos.use-case';
import { ToggleTodoUseCase } from '../../application/use-cases/toggle-todo.use-case';
import { UpdateTodoUseCase } from '../../application/use-cases/update-todo.use-case';
import { CreateTodoDto } from '../../application/dtos/create-todo.dto';
import { UpdateTodoDto } from '../../application/dtos/update-todo.dto';
import { TodoNotFoundError } from '../../domain/errors/todo-not-found.error';
import { toTodoResponse, TodoResponse } from './todo-response.mapper';

@Controller('todos')
export class TodoController {
  constructor(
    private readonly createTodoUseCase: CreateTodoUseCase,
    private readonly listTodosUseCase: ListTodosUseCase,
    private readonly listOverdueTodosUseCase: ListOverdueTodosUseCase,
    private readonly getTodoUseCase: GetTodoUseCase,
    private readonly updateTodoUseCase: UpdateTodoUseCase,
    private readonly deleteTodoUseCase: DeleteTodoUseCase,
    private readonly toggleTodoUseCase: ToggleTodoUseCase,
  ) {}

  @Post()
  async create(@Body() dto: CreateTodoDto): Promise<TodoResponse> {
    const todo = await this.createTodoUseCase.execute(dto);
    return toTodoResponse(todo);
  }

  @Get()
  async findAll(): Promise<TodoResponse[]> {
    const todos = await this.listTodosUseCase.execute();
    return todos.map(toTodoResponse);
  }

  // Must be declared before the ':id' route below — otherwise Nest would
  // match GET /todos/overdue against ':id' and treat "overdue" as an id.
  @Get('overdue')
  async findOverdue(): Promise<TodoResponse[]> {
    const todos = await this.listOverdueTodosUseCase.execute();
    return todos.map(toTodoResponse);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<TodoResponse> {
    const todo = await this.runOrThrowNotFound(() => this.getTodoUseCase.execute(id));
    return toTodoResponse(todo);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateTodoDto): Promise<TodoResponse> {
    const todo = await this.runOrThrowNotFound(() => this.updateTodoUseCase.execute(id, dto));
    return toTodoResponse(todo);
  }

  @Patch(':id/toggle')
  async toggle(@Param('id') id: string): Promise<TodoResponse> {
    const todo = await this.runOrThrowNotFound(() => this.toggleTodoUseCase.execute(id));
    return toTodoResponse(todo);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    await this.runOrThrowNotFound(() => this.deleteTodoUseCase.execute(id));
  }

  /**
   * Translates the framework-agnostic TodoNotFoundError raised by the
   * application layer into a Nest-specific 404 response. This keeps the
   * HTTP concern confined to the presentation layer.
   */
  private async runOrThrowNotFound<T>(action: () => Promise<T>): Promise<T> {
    try {
      return await action();
    } catch (error) {
      if (error instanceof TodoNotFoundError) {
        throw new NotFoundException(error.message);
      }
      throw error;
    }
  }
}
