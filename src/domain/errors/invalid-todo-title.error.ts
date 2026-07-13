import { DomainError } from './domain.error';

export class InvalidTodoTitleError extends DomainError {
  constructor() {
    super('Title must not be empty');
  }
}
