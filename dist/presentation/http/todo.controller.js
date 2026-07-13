"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoController = void 0;
const common_1 = require("@nestjs/common");
const create_todo_use_case_1 = require("../../application/use-cases/create-todo.use-case");
const delete_todo_use_case_1 = require("../../application/use-cases/delete-todo.use-case");
const get_todo_use_case_1 = require("../../application/use-cases/get-todo.use-case");
const list_todos_use_case_1 = require("../../application/use-cases/list-todos.use-case");
const list_overdue_todos_use_case_1 = require("../../application/use-cases/list-overdue-todos.use-case");
const toggle_todo_use_case_1 = require("../../application/use-cases/toggle-todo.use-case");
const update_todo_use_case_1 = require("../../application/use-cases/update-todo.use-case");
const create_todo_dto_1 = require("../../application/dtos/create-todo.dto");
const update_todo_dto_1 = require("../../application/dtos/update-todo.dto");
const todo_not_found_error_1 = require("../../domain/errors/todo-not-found.error");
const todo_response_mapper_1 = require("./todo-response.mapper");
let TodoController = class TodoController {
    constructor(createTodoUseCase, listTodosUseCase, listOverdueTodosUseCase, getTodoUseCase, updateTodoUseCase, deleteTodoUseCase, toggleTodoUseCase) {
        this.createTodoUseCase = createTodoUseCase;
        this.listTodosUseCase = listTodosUseCase;
        this.listOverdueTodosUseCase = listOverdueTodosUseCase;
        this.getTodoUseCase = getTodoUseCase;
        this.updateTodoUseCase = updateTodoUseCase;
        this.deleteTodoUseCase = deleteTodoUseCase;
        this.toggleTodoUseCase = toggleTodoUseCase;
    }
    async create(dto) {
        const todo = await this.createTodoUseCase.execute(dto);
        return (0, todo_response_mapper_1.toTodoResponse)(todo);
    }
    async findAll() {
        const todos = await this.listTodosUseCase.execute();
        return todos.map(todo_response_mapper_1.toTodoResponse);
    }
    async findOverdue() {
        const todos = await this.listOverdueTodosUseCase.execute();
        return todos.map(todo_response_mapper_1.toTodoResponse);
    }
    async findOne(id) {
        const todo = await this.runOrThrowNotFound(() => this.getTodoUseCase.execute(id));
        return (0, todo_response_mapper_1.toTodoResponse)(todo);
    }
    async update(id, dto) {
        const todo = await this.runOrThrowNotFound(() => this.updateTodoUseCase.execute(id, dto));
        return (0, todo_response_mapper_1.toTodoResponse)(todo);
    }
    async toggle(id) {
        const todo = await this.runOrThrowNotFound(() => this.toggleTodoUseCase.execute(id));
        return (0, todo_response_mapper_1.toTodoResponse)(todo);
    }
    async remove(id) {
        await this.runOrThrowNotFound(() => this.deleteTodoUseCase.execute(id));
    }
    async runOrThrowNotFound(action) {
        try {
            return await action();
        }
        catch (error) {
            if (error instanceof todo_not_found_error_1.TodoNotFoundError) {
                throw new common_1.NotFoundException(error.message);
            }
            throw error;
        }
    }
};
exports.TodoController = TodoController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_todo_dto_1.CreateTodoDto]),
    __metadata("design:returntype", Promise)
], TodoController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TodoController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('overdue'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TodoController.prototype, "findOverdue", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TodoController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_todo_dto_1.UpdateTodoDto]),
    __metadata("design:returntype", Promise)
], TodoController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/toggle'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TodoController.prototype, "toggle", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TodoController.prototype, "remove", null);
exports.TodoController = TodoController = __decorate([
    (0, common_1.Controller)('todos'),
    __metadata("design:paramtypes", [create_todo_use_case_1.CreateTodoUseCase,
        list_todos_use_case_1.ListTodosUseCase,
        list_overdue_todos_use_case_1.ListOverdueTodosUseCase,
        get_todo_use_case_1.GetTodoUseCase,
        update_todo_use_case_1.UpdateTodoUseCase,
        delete_todo_use_case_1.DeleteTodoUseCase,
        toggle_todo_use_case_1.ToggleTodoUseCase])
], TodoController);
//# sourceMappingURL=todo.controller.js.map