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
export declare class Todo {
    readonly id: string;
    readonly createdAt: Date;
    private _title;
    private _description?;
    private _completed;
    private _dueDate?;
    constructor(props: TodoProps);
    get title(): string;
    get description(): string | undefined;
    get completed(): boolean;
    get dueDate(): Date | undefined;
    toggleCompleted(): void;
    updateDetails(details: UpdateTodoDetails): void;
    isOverdue(): boolean;
    private assertTitleIsValid;
}
