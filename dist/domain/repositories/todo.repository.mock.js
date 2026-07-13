"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMockTodoRepository = createMockTodoRepository;
function createMockTodoRepository() {
    return {
        save: jest.fn(),
        findAll: jest.fn(),
        findById: jest.fn(),
        delete: jest.fn(),
    };
}
//# sourceMappingURL=todo.repository.mock.js.map