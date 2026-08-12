"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Todo = void 0;
class Todo {
    constructor(props) {
        this.assertTitleIsValid(props.title);
        this.id = props.id;
        this._title = props.title;
        this._description = props.description;
        this._completed = props.completed ?? false;
        this.createdAt = props.createdAt ?? new Date();
        this._dueDate = props.dueDate;
    }
    get title() {
        return this._title;
    }
    get description() {
        return this._description;
    }
    get completed() {
        return this._completed;
    }
    get dueDate() {
        return this._dueDate;
    }
    toggleCompleted() {
        this._completed = !this._completed;
    }
    isOverdue() {
        if (!this._dueDate || this._completed) {
            return false;
        }
        return this._dueDate.getTime() < Date.now();
    }
    updateDetails(details) {
        if (details.title !== undefined) {
            this.assertTitleIsValid(details.title);
            this._title = details.title;
        }
        if (details.description !== undefined) {
            this._description = details.description;
        }
        if (details.dueDate !== undefined) {
            this._dueDate = details.dueDate;
        }
    }
    assertTitleIsValid(title) {
        if (!title || title.trim().length === 0) {
            throw new Error('Title must not be empty');
        }
    }
}
exports.Todo = Todo;
//# sourceMappingURL=todo.entity.js.map