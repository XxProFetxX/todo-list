# Code Review Rules

Stack: NestJS + TypeScript. Architecture: Clean Architecture (domain → application → infrastructure/presentation).

---

## Layering (Clean Architecture)

Folders: `domain/` (entities, repository interfaces, domain errors) → `application/` (use-cases, DTOs) → `infrastructure/` (persistence, external adapters) → `presentation/` (controllers, mappers).

REJECT if:

- `domain/**` imports anything from `application/`, `infrastructure/`, or `presentation/`
- `application/**` imports a concrete class from `infrastructure/**` instead of a `domain/repositories/*` interface
- `presentation/**` (controllers) contains business logic instead of delegating to a use-case
- NestJS decorators (`@Injectable`, `@Controller`, etc.) used inside `domain/entities/**`
- A use-case instantiates a repository implementation directly instead of receiving it via constructor injection

REQUIRE:

- Each use-case in `application/use-cases/` has a single public method (e.g. `execute()`)
- Repository implementations in `infrastructure/persistence/` implement the interface defined in `domain/repositories/`

---

## SOLID

REJECT if:

- **SRP**: a class/use-case has more than one reason to change (e.g. a use-case that also formats HTTP responses)
- **OCP**: a `switch`/`if-else` chain on a type discriminator that should be polymorphism or strategy instead
- **LSP**: a repository implementation that throws/returns differently than the interface contract implies (e.g. returns `null` where the interface promises to throw `TodoNotFoundError`)
- **ISP**: a repository interface with methods a consumer doesn't use (split into smaller interfaces)
- **DIP**: a class depends on a concrete implementation (`InMemoryTodoRepository`) instead of the abstraction (`TodoRepository` interface)

PREFER:

- Constructor injection over manual instantiation
- Small, focused interfaces (`domain/repositories/*`) over one large repository interface

---

## TypeScript / NestJS

REJECT if:

- `any` type without justification comment
- Missing return types on public methods (use-cases, controllers, repository interfaces)
- DTOs (`application/dtos/*`) without `class-validator` decorators
- Controllers returning domain entities directly instead of a mapper (`todo-response.mapper.ts`)
- Empty catch blocks or swallowed errors

REQUIRE:

- Domain errors (`domain/errors/*`) extend a base error class, not generic `Error`
- New use-cases include a corresponding `.spec.ts` with at least: happy path + one edge case

---

## Testing

REJECT if:

- New use-case or repository method added without a `.spec.ts`
- Tests mock `domain` entities but skip mocking the repository interface (use `todo.repository.mock.ts` pattern)

---

## Response Format

FIRST LINE must be exactly:
STATUS: PASSED
or
STATUS: FAILED

If FAILED, list: `file:line - rule violated - issue`
