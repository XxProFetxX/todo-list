"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoNotFoundError = void 0;
const domain_error_1 = require("./domain.error");
class TodoNotFoundError extends domain_error_1.DomainError {
    constructor(id) {
        super(`Todo with id "${id}" was not found`);
    }
}
exports.TodoNotFoundError = TodoNotFoundError;
//# sourceMappingURL=todo-not-found.error.js.map