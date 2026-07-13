"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidTodoTitleError = void 0;
const domain_error_1 = require("./domain.error");
class InvalidTodoTitleError extends domain_error_1.DomainError {
    constructor() {
        super('Title must not be empty');
    }
}
exports.InvalidTodoTitleError = InvalidTodoTitleError;
//# sourceMappingURL=invalid-todo-title.error.js.map