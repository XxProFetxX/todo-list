import { InvalidTodoTitleError } from '../errors/invalid-todo-title.error';

export interface TodoProps {
  id: string;
  title: string;
  description?: string;
  completed?: boolean;
  createdAt?: Date;
  dueDate?: Date;
}

export interface UpdateTodoDetails {
  title?: string;
  description?: string;
  dueDate?: Date;
}

/**
 * Todo is the core domain entity. It has no dependency on Nest or any
 * external framework, and it owns its own invariants (e.g. title cannot
 * be empty).
 */
export class Todo {
  readonly id: string;
  readonly createdAt: Date;
  private _title: string;
  private _description?: string;
  private _completed: boolean;
  private _dueDate?: Date;

  constructor(props: TodoProps) {
    this.assertTitleIsValid(props.title);

    this.id = props.id;
    this._title = props.title;
    this._description = props.description;
    this._completed = props.completed ?? false;
    this.createdAt = props.createdAt ?? new Date();
    this._dueDate = props.dueDate;
  }

  get title(): string {
    return this._title;
  }

  get description(): string | undefined {
    return this._description;
  }

  get completed(): boolean {
    return this._completed;
  }

  get dueDate(): Date | undefined {
    return this._dueDate;
  }

  toggleCompleted(): void {
    this._completed = !this._completed;
  }

  /**
   * A todo is overdue only when it has a dueDate, that dueDate has already
   * passed, and the todo has not been completed. A completed todo is never
   * overdue, regardless of its dueDate.
   */
  isOverdue(): boolean {
    if (!this._dueDate || this._completed) {
      return false;
    }

    return this._dueDate.getTime() < Date.now();
  }

  updateDetails(details: UpdateTodoDetails): void {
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

  private assertTitleIsValid(title: string): void {
    if (!title || title.trim().length === 0) {
      throw new InvalidTodoTitleError();
    }
  }
}
