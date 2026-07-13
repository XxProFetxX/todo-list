export interface TodoProps {
  id: string;
  title: string;
  description?: string;
  completed?: boolean;
  createdAt?: Date;
}

export interface UpdateTodoDetails {
  title?: string;
  description?: string;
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

  constructor(props: TodoProps) {
    this.assertTitleIsValid(props.title);

    this.id = props.id;
    this._title = props.title;
    this._description = props.description;
    this._completed = props.completed ?? false;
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
  }

  private assertTitleIsValid(title: string): void {
    if (!title || title.trim().length === 0) {
      throw new Error('Title must not be empty');
    }
  }
}
