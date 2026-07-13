import { Todo } from '../entities/todo.entity';

/**
 * TodoRepository is the port (in the hexagonal architecture sense) that the
 * application layer depends on. It has no knowledge of how todos are
 * actually persisted (in-memory today, could be a database tomorrow) —
 * that is the Dependency Inversion Principle in action.
 */
export interface TodoRepository {
  save(todo: Todo): Promise<Todo>;
  findAll(): Promise<Todo[]>;
  findById(id: string): Promise<Todo | null>;
  delete(id: string): Promise<void>;
}

/**
 * Injection token used by Nest's DI container to resolve a concrete
 * TodoRepository implementation without the application layer knowing
 * about it.
 */
export const TODO_REPOSITORY = Symbol('TODO_REPOSITORY');
