"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoModule = void 0;
const common_1 = require("@nestjs/common");
const todo_repository_1 = require("../../domain/repositories/todo.repository");
const in_memory_todo_repository_1 = require("../../infrastructure/persistence/in-memory-todo.repository");
const create_todo_use_case_1 = require("../../application/use-cases/create-todo.use-case");
const list_todos_use_case_1 = require("../../application/use-cases/list-todos.use-case");
const list_overdue_todos_use_case_1 = require("../../application/use-cases/list-overdue-todos.use-case");
const get_todo_use_case_1 = require("../../application/use-cases/get-todo.use-case");
const update_todo_use_case_1 = require("../../application/use-cases/update-todo.use-case");
const delete_todo_use_case_1 = require("../../application/use-cases/delete-todo.use-case");
const toggle_todo_use_case_1 = require("../../application/use-cases/toggle-todo.use-case");
const todo_controller_1 = require("./todo.controller");
let TodoModule = class TodoModule {
};
exports.TodoModule = TodoModule;
exports.TodoModule = TodoModule = __decorate([
    (0, common_1.Module)({
        controllers: [todo_controller_1.TodoController],
        providers: [
            { provide: todo_repository_1.TODO_REPOSITORY, useClass: in_memory_todo_repository_1.InMemoryTodoRepository },
            create_todo_use_case_1.CreateTodoUseCase,
            list_todos_use_case_1.ListTodosUseCase,
            list_overdue_todos_use_case_1.ListOverdueTodosUseCase,
            get_todo_use_case_1.GetTodoUseCase,
            update_todo_use_case_1.UpdateTodoUseCase,
            delete_todo_use_case_1.DeleteTodoUseCase,
            toggle_todo_use_case_1.ToggleTodoUseCase,
        ],
    })
], TodoModule);
//# sourceMappingURL=todo.module.js.map