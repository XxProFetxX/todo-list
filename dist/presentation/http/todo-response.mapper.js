"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toTodoResponse = toTodoResponse;
function toTodoResponse(todo) {
    return {
        id: todo.id,
        title: todo.title,
        description: todo.description,
        completed: todo.completed,
        dueDate: todo.dueDate,
        overdue: todo.isOverdue(),
        createdAt: todo.createdAt,
    };
}
//# sourceMappingURL=todo-response.mapper.js.map