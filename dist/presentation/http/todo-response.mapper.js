"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toTodoResponse = toTodoResponse;
function toTodoResponse(todo) {
    return {
        id: todo.id,
        title: todo.title,
        description: todo.description,
        completed: todo.completed,
        createdAt: todo.createdAt,
        dueDate: todo.dueDate,
        isOverdue: todo.isOverdue(),
    };
}
//# sourceMappingURL=todo-response.mapper.js.map