import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import { Todo } from '../../domain/entities/todo.entity';
import { TODO_REPOSITORY, TodoRepository } from '../../domain/repositories/todo.repository';
import { CreateTodoDto } from '../dtos/create-todo.dto';

@Injectable()
export class CreateTodoUseCase {
  constructor(@Inject(TODO_REPOSITORY) private readonly todoRepository: TodoRepository) {}

  async execute(dto: CreateTodoDto): Promise<Todo> {
    const todo = new Todo({
      id: randomUUID(),
      title: dto.title,
      description: dto.description,
      dueDate: dto.dueDate !== undefined ? new Date(dto.dueDate) : undefined,
    });

    return this.todoRepository.save(todo);
  }
}
