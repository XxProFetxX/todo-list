import { Module } from '@nestjs/common';
import { TODO_REPOSITORY } from '../../domain/repositories/todo.repository';
import { InMemoryTodoRepository } from '../../infrastructure/persistence/in-memory-todo.repository';
import { CreateTodoUseCase } from '../../application/use-cases/create-todo.use-case';
import { ListTodosUseCase } from '../../application/use-cases/list-todos.use-case';
import { ListOverdueTodosUseCase } from '../../application/use-cases/list-overdue-todos.use-case';
import { GetTodoUseCase } from '../../application/use-cases/get-todo.use-case';
import { UpdateTodoUseCase } from '../../application/use-cases/update-todo.use-case';
import { DeleteTodoUseCase } from '../../application/use-cases/delete-todo.use-case';
import { ToggleTodoUseCase } from '../../application/use-cases/toggle-todo.use-case';
import { TodoController } from './todo.controller';

@Module({
  controllers: [TodoController],
  providers: [
    // Dependency Inversion Principle: the application layer depends on the
    // TODO_REPOSITORY port; Nest resolves it to this concrete in-memory
    // adapter. Swapping persistence later only means changing this line.
    { provide: TODO_REPOSITORY, useClass: InMemoryTodoRepository },
    CreateTodoUseCase,
    ListTodosUseCase,
    ListOverdueTodosUseCase,
    GetTodoUseCase,
    UpdateTodoUseCase,
    DeleteTodoUseCase,
    ToggleTodoUseCase,
  ],
})
export class TodoModule {}
