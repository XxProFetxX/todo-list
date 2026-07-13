import { Inject, Injectable } from '@nestjs/common';
import { Todo } from '../../domain/entities/todo.entity';
import { TodoNotFoundError } from '../../domain/errors/todo-not-found.error';
import { TODO_REPOSITORY, TodoRepository } from '../../domain/repositories/todo.repository';

@Injectable()
export class ToggleTodoUseCase {
  constructor(@Inject(TODO_REPOSITORY) private readonly todoRepository: TodoRepository) {}

  async execute(id: string): Promise<Todo> {
    const todo = await this.todoRepository.findById(id);

    if (!todo) {
      throw new TodoNotFoundError(id);
    }

    todo.toggleCompleted();

    return this.todoRepository.save(todo);
  }
}
