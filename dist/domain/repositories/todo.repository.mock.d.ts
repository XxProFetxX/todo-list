import { TodoRepository } from './todo.repository';
export type MockTodoRepository = jest.Mocked<TodoRepository>;
export declare function createMockTodoRepository(): MockTodoRepository;
