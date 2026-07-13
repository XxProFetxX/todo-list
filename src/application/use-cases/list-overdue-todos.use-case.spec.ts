import { createMockTodoRepository, MockTodoRepository } from '../../domain/repositories/todo.repository.mock';
import { Todo } from '../../domain/entities/todo.entity';
import { ListOverdueTodosUseCase } from './list-overdue-todos.use-case';

describe('ListOverdueTodosUseCase', () => {
  let repository: MockTodoRepository;
  let useCase: ListOverdueTodosUseCase;

  beforeEach(() => {
    repository = createMockTodoRepository();
    useCase = new ListOverdueTodosUseCase(repository);
  });

  it('returns only the overdue todos from the repository', async () => {
    const overdue = new Todo({ id: '1', title: 'Overdue', dueDate: new Date('2000-01-01') });
    const notDueYet = new Todo({ id: '2', title: 'Not due yet', dueDate: new Date('2999-01-01') });
    const completedOverdue = new Todo({
      id: '3',
      title: 'Completed but overdue',
      dueDate: new Date('2000-01-01'),
      completed: true,
    });
    const withoutDueDate = new Todo({ id: '4', title: 'No due date' });

    repository.findAll.mockResolvedValue([overdue, notDueYet, completedOverdue, withoutDueDate]);

    const result = await useCase.execute();

    expect(result).toEqual([overdue]);
  });

  it('returns an empty array when there are no overdue todos', async () => {
    repository.findAll.mockResolvedValue([new Todo({ id: '1', title: 'Not due yet', dueDate: new Date('2999-01-01') })]);

    const result = await useCase.execute();

    expect(result).toEqual([]);
  });
});
