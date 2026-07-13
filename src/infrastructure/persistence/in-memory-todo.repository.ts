import { Injectable } from '@nestjs/common';
import { Todo } from '../../domain/entities/todo.entity';
import { TodoRepository } from '../../domain/repositories/todo.repository';

/**
 * Concrete adapter for the TodoRepository port. Registered as a singleton
 * Nest provider, it keeps all todos in a Map for the lifetime of the
 * process — no database, no filesystem, no external service.
 */
@Injectable()
export class InMemoryTodoRepository implements TodoRepository {
  private readonly todos = new Map<string, Todo>();

  async save(todo: Todo): Promise<Todo> {
    this.todos.set(todo.id, todo);
    return todo;
  }

  async findAll(): Promise<Todo[]> {
    return Array.from(this.todos.values());
  }

  async findById(id: string): Promise<Todo | null> {
    return this.todos.get(id) ?? null;
  }

  async delete(id: string): Promise<void> {
    this.todos.delete(id);
  }
}
