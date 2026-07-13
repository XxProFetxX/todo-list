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
export declare class Todo {
    readonly id: string;
    readonly createdAt: Date;
    private _title;
    private _description?;
    private _completed;
    constructor(props: TodoProps);
    get title(): string;
    get description(): string | undefined;
    get completed(): boolean;
    toggleCompleted(): void;
    updateDetails(details: UpdateTodoDetails): void;
    private assertTitleIsValid;
}
