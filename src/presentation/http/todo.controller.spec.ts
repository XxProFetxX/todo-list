import { NotFoundException } from '@nestjs/common';
import { Todo } from '../../domain/entities/todo.entity';
import { TodoNotFoundError } from '../../domain/errors/todo-not-found.error';
import { CreateTodoUseCase } from '../../application/use-cases/create-todo.use-case';
import { ListTodosUseCase } from '../../application/use-cases/list-todos.use-case';
import { GetTodoUseCase } from '../../application/use-cases/get-todo.use-case';
import { UpdateTodoUseCase } from '../../application/use-cases/update-todo.use-case';
import { DeleteTodoUseCase } from '../../application/use-cases/delete-todo.use-case';
import { ToggleTodoUseCase } from '../../application/use-cases/toggle-todo.use-case';
import { TodoController } from './todo.controller';

function mockUseCase() {
  return { execute: jest.fn() } as any;
}

describe('TodoController', () => {
  let controller: TodoController;
  let createTodoUseCase: jest.Mocked<Pick<CreateTodoUseCase, 'execute'>>;
  let listTodosUseCase: jest.Mocked<Pick<ListTodosUseCase, 'execute'>>;
  let getTodoUseCase: jest.Mocked<Pick<GetTodoUseCase, 'execute'>>;
  let updateTodoUseCase: jest.Mocked<Pick<UpdateTodoUseCase, 'execute'>>;
  let deleteTodoUseCase: jest.Mocked<Pick<DeleteTodoUseCase, 'execute'>>;
  let toggleTodoUseCase: jest.Mocked<Pick<ToggleTodoUseCase, 'execute'>>;

  beforeEach(() => {
    createTodoUseCase = mockUseCase();
    listTodosUseCase = mockUseCase();
    getTodoUseCase = mockUseCase();
    updateTodoUseCase = mockUseCase();
    deleteTodoUseCase = mockUseCase();
    toggleTodoUseCase = mockUseCase();

    controller = new TodoController(
      createTodoUseCase as unknown as CreateTodoUseCase,
      listTodosUseCase as unknown as ListTodosUseCase,
      getTodoUseCase as unknown as GetTodoUseCase,
      updateTodoUseCase as unknown as UpdateTodoUseCase,
      deleteTodoUseCase as unknown as DeleteTodoUseCase,
      toggleTodoUseCase as unknown as ToggleTodoUseCase,
    );
  });

  describe('create', () => {
    it('delegates to CreateTodoUseCase and returns the mapped response', async () => {
      const todo = new Todo({ id: '1', title: 'Buy milk' });
      createTodoUseCase.execute.mockResolvedValue(todo);

      const result = await controller.create({ title: 'Buy milk' });

      expect(createTodoUseCase.execute).toHaveBeenCalledWith({ title: 'Buy milk' });
      expect(result).toEqual({
        id: '1',
        title: 'Buy milk',
        description: undefined,
        completed: false,
        createdAt: todo.createdAt,
        dueDate: undefined,
        overdue: false,
      });
    });
  });

  describe('findAll', () => {
    it('delegates to ListTodosUseCase and returns mapped todos', async () => {
      const todos = [new Todo({ id: '1', title: 'A' }), new Todo({ id: '2', title: 'B' })];
      listTodosUseCase.execute.mockResolvedValue(todos);

      const result = await controller.findAll({});

      expect(listTodosUseCase.execute).toHaveBeenCalledWith({});
      expect(result).toHaveLength(2);
      expect(result[0].id).toBe('1');
      expect(result[1].id).toBe('2');
    });

    it('passes overdue: true to ListTodosUseCase when query.overdue is "true"', async () => {
      listTodosUseCase.execute.mockResolvedValue([]);

      await controller.findAll({ overdue: 'true' });

      expect(listTodosUseCase.execute).toHaveBeenCalledWith({ overdue: true });
    });

    it('passes overdue: false to ListTodosUseCase when query.overdue is "false"', async () => {
      listTodosUseCase.execute.mockResolvedValue([]);

      await controller.findAll({ overdue: 'false' });

      expect(listTodosUseCase.execute).toHaveBeenCalledWith({ overdue: false });
    });

    it('does not force an overdue filter when query.overdue is absent', async () => {
      listTodosUseCase.execute.mockResolvedValue([]);

      await controller.findAll({});

      expect(listTodosUseCase.execute).toHaveBeenCalledWith({});
    });
  });

  describe('findOne', () => {
    it('returns the mapped todo when found', async () => {
      const todo = new Todo({ id: '1', title: 'Buy milk' });
      getTodoUseCase.execute.mockResolvedValue(todo);

      const result = await controller.findOne('1');

      expect(getTodoUseCase.execute).toHaveBeenCalledWith('1');
      expect(result.id).toBe('1');
    });

    it('throws NotFoundException when the use case throws TodoNotFoundError', async () => {
      getTodoUseCase.execute.mockRejectedValue(new TodoNotFoundError('missing'));

      await expect(controller.findOne('missing')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('returns the mapped updated todo', async () => {
      const todo = new Todo({ id: '1', title: 'New title' });
      updateTodoUseCase.execute.mockResolvedValue(todo);

      const result = await controller.update('1', { title: 'New title' });

      expect(updateTodoUseCase.execute).toHaveBeenCalledWith('1', { title: 'New title' });
      expect(result.title).toBe('New title');
    });

    it('throws NotFoundException when the use case throws TodoNotFoundError', async () => {
      updateTodoUseCase.execute.mockRejectedValue(new TodoNotFoundError('missing'));

      await expect(controller.update('missing', { title: 'X' })).rejects.toThrow(NotFoundException);
    });
  });

  describe('toggle', () => {
    it('returns the mapped toggled todo', async () => {
      const todo = new Todo({ id: '1', title: 'Buy milk', completed: true });
      toggleTodoUseCase.execute.mockResolvedValue(todo);

      const result = await controller.toggle('1');

      expect(toggleTodoUseCase.execute).toHaveBeenCalledWith('1');
      expect(result.completed).toBe(true);
    });

    it('throws NotFoundException when the use case throws TodoNotFoundError', async () => {
      toggleTodoUseCase.execute.mockRejectedValue(new TodoNotFoundError('missing'));

      await expect(controller.toggle('missing')).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('delegates to DeleteTodoUseCase', async () => {
      deleteTodoUseCase.execute.mockResolvedValue(undefined);

      await controller.remove('1');

      expect(deleteTodoUseCase.execute).toHaveBeenCalledWith('1');
    });

    it('throws NotFoundException when the use case throws TodoNotFoundError', async () => {
      deleteTodoUseCase.execute.mockRejectedValue(new TodoNotFoundError('missing'));

      await expect(controller.remove('missing')).rejects.toThrow(NotFoundException);
    });
  });
});
