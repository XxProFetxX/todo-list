import { Inject, Injectable } from '@nestjs/common';
import { TodoNotFoundError } from '../../domain/errors/todo-not-found.error';
import { TODO_REPOSITORY, TodoRepository } from '../../domain/repositories/todo.repository';

@Injectable()
export class DeleteTodoUseCase {
  constructor(@Inject(TODO_REPOSITORY) private readonly todoRepository: TodoRepository) {}

  async execute(id: string): Promise<void> {
    const todo = await this.todoRepository.findById(id);

    if (!todo) {
      throw new TodoNotFoundError(id);
    }

    await this.todoRepository.delete(id);
  }
}
