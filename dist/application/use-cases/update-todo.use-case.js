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
exports.UpdateTodoUseCase = void 0;
const common_1 = require("@nestjs/common");
const todo_not_found_error_1 = require("../../domain/errors/todo-not-found.error");
const todo_repository_1 = require("../../domain/repositories/todo.repository");
let UpdateTodoUseCase = class UpdateTodoUseCase {
    constructor(todoRepository) {
        this.todoRepository = todoRepository;
    }
    async execute(id, dto) {
        const todo = await this.todoRepository.findById(id);
        if (!todo) {
            throw new todo_not_found_error_1.TodoNotFoundError(id);
        }
        todo.updateDetails({
            title: dto.title,
            description: dto.description,
            dueDate: dto.dueDate !== undefined ? new Date(dto.dueDate) : undefined,
        });
        return this.todoRepository.save(todo);
    }
};
exports.UpdateTodoUseCase = UpdateTodoUseCase;
exports.UpdateTodoUseCase = UpdateTodoUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(todo_repository_1.TODO_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], UpdateTodoUseCase);
//# sourceMappingURL=update-todo.use-case.js.map