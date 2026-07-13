import { DomainError } from './domain.error';
export declare class TodoNotFoundError extends DomainError {
    constructor(id: string);
}
