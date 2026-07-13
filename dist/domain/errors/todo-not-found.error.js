"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoNotFoundError = void 0;
class TodoNotFoundError extends Error {
    constructor(id) {
        super(`Todo with id "${id}" was not found`);
        this.name = 'TodoNotFoundError';
    }
}
exports.TodoNotFoundError = TodoNotFoundError;
//# sourceMappingURL=todo-not-found.error.js.map