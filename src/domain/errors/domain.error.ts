/**
 * Base class for every domain-level error. Keeping a common base lets
 * callers (e.g. TodoController.runOrThrowNotFound) distinguish domain
 * violations from unexpected framework/runtime errors via `instanceof`.
 */
export abstract class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}
