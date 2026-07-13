import { Inject, Injectable } from '@nestjs/common';
import { Todo } from '../../domain/entities/todo.entity';
import { TODO_REPOSITORY, TodoRepository } from '../../domain/repositories/todo.repository';

/**
 * Reuses TodoRepository.findAll and filters in this layer instead of adding
 * a dedicated port method: the "overdue" rule lives in Todo.isOverdue() (the
 * domain), so this use case only orchestrates, it does not reimplement the
 * rule or push it down into the persistence adapter.
 */
@Injectable()
export class ListOverdueTodosUseCase {
  constructor(@Inject(TODO_REPOSITORY) private readonly todoRepository: TodoRepository) {}

  async execute(): Promise<Todo[]> {
    const todos = await this.todoRepository.findAll();
    return todos.filter((todo) => todo.isOverdue());
  }
}
