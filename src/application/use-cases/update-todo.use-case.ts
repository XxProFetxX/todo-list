import { Inject, Injectable } from '@nestjs/common';
import { Todo } from '../../domain/entities/todo.entity';
import { TodoNotFoundError } from '../../domain/errors/todo-not-found.error';
import { TODO_REPOSITORY, TodoRepository } from '../../domain/repositories/todo.repository';
import { UpdateTodoDto } from '../dtos/update-todo.dto';

@Injectable()
export class UpdateTodoUseCase {
  constructor(@Inject(TODO_REPOSITORY) private readonly todoRepository: TodoRepository) {}

  async execute(id: string, dto: UpdateTodoDto): Promise<Todo> {
    const todo = await this.todoRepository.findById(id);

    if (!todo) {
      throw new TodoNotFoundError(id);
    }

    todo.updateDetails({
      title: dto.title,
      description: dto.description,
      dueDate: dto.dueDate !== undefined ? new Date(dto.dueDate) : undefined,
    });

    return this.todoRepository.save(todo);
  }
}
