"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryTodoRepository = void 0;
const common_1 = require("@nestjs/common");
let InMemoryTodoRepository = class InMemoryTodoRepository {
    constructor() {
        this.todos = new Map();
    }
    async save(todo) {
        this.todos.set(todo.id, todo);
        return todo;
    }
    async findAll() {
        return Array.from(this.todos.values());
    }
    async findById(id) {
        return this.todos.get(id) ?? null;
    }
    async delete(id) {
        this.todos.delete(id);
    }
};
exports.InMemoryTodoRepository = InMemoryTodoRepository;
exports.InMemoryTodoRepository = InMemoryTodoRepository = __decorate([
    (0, common_1.Injectable)()
], InMemoryTodoRepository);
//# sourceMappingURL=in-memory-todo.repository.js.map