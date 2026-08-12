import { Inject, Injectable } from '@nestjs/common';
import { Todo } from '../../domain/entities/todo.entity';
import { TODO_REPOSITORY, TodoRepository } from '../../domain/repositories/todo.repository';

export interface ListTodosFilter {
  overdue?: boolean;
}

@Injectable()
export class ListTodosUseCase {
  constructor(@Inject(TODO_REPOSITORY) private readonly todoRepository: TodoRepository) {}

  async execute(filter?: ListTodosFilter): Promise<Todo[]> {
    const todos = await this.todoRepository.findAll();

    if (filter?.overdue === true) {
      return todos.filter((todo) => todo.isOverdue());
    }

    return todos;
  }
}
