import { DomainError } from './domain.error';

/**
 * Domain-level error, free of any HTTP/Nest concerns. The presentation
 * layer is responsible for translating this into a 404 response.
 */
export class TodoNotFoundError extends DomainError {
  constructor(id: string) {
    super(`Todo with id "${id}" was not found`);
  }
}
