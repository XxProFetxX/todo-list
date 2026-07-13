/**
 * Domain-level error, free of any HTTP/Nest concerns. The presentation
 * layer is responsible for translating this into a 404 response.
 */
export class TodoNotFoundError extends Error {
  constructor(id: string) {
    super(`Todo with id "${id}" was not found`);
    this.name = 'TodoNotFoundError';
  }
}
