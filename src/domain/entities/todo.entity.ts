export interface TodoProps {
  id: string;
  title: string;
  description?: string;
  completed?: boolean;
  dueDate?: Date;
  createdAt?: Date;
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
    this._dueDate = props.dueDate;
    this.createdAt = props.createdAt ?? new Date();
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

  /**
   * A todo is overdue only while it still needs attention: it must have a
   * dueDate in the past AND not be completed. Completion always wins, even
   * if the dueDate has since elapsed.
   */
  isOverdue(): boolean {
    if (this._completed || !this._dueDate) {
      return false;
    }

    return this._dueDate.getTime() < Date.now();
  }

  private assertTitleIsValid(title: string): void {
    if (!title || title.trim().length === 0) {
      throw new Error('Title must not be empty');
    }
  }
}
