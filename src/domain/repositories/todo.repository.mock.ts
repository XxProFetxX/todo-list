import { TodoRepository } from './todo.repository';

/**
 * Shared test double for TodoRepository. Pure test infrastructure (no
 * behavior of its own beyond jest.fn() stubs), used to unit-test the
 * application layer in isolation from any concrete persistence mechanism.
 */
export type MockTodoRepository = jest.Mocked<TodoRepository>;

export function createMockTodoRepository(): MockTodoRepository {
  return {
    save: jest.fn(),
    findAll: jest.fn(),
    findById: jest.fn(),
    delete: jest.fn(),
  };
}
