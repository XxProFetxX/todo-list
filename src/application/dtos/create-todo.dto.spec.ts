import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateTodoDto } from './create-todo.dto';

describe('CreateTodoDto', () => {
  it('is valid with only a title', async () => {
    const dto = plainToInstance(CreateTodoDto, { title: 'Buy milk' });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('is valid with title and description', async () => {
    const dto = plainToInstance(CreateTodoDto, {
      title: 'Buy milk',
      description: '2 liters',
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('is invalid when title is missing', async () => {
    const dto = plainToInstance(CreateTodoDto, {});

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'title')).toBe(true);
  });

  it('is invalid when title is empty', async () => {
    const dto = plainToInstance(CreateTodoDto, { title: '' });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'title')).toBe(true);
  });

  it('is invalid when title is not a string', async () => {
    const dto = plainToInstance(CreateTodoDto, { title: 123 });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'title')).toBe(true);
  });

  it('is invalid when description is not a string', async () => {
    const dto = plainToInstance(CreateTodoDto, { title: 'Buy milk', description: 123 });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'description')).toBe(true);
  });

  it('is valid with a well-formed ISO 8601 dueDate', async () => {
    const dto = plainToInstance(CreateTodoDto, {
      title: 'Buy milk',
      dueDate: '2099-01-01T00:00:00.000Z',
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('is valid without a dueDate', async () => {
    const dto = plainToInstance(CreateTodoDto, { title: 'Buy milk' });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('is invalid when dueDate is not a valid ISO 8601 string', async () => {
    const dto = plainToInstance(CreateTodoDto, { title: 'Buy milk', dueDate: 'not-a-date' });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'dueDate')).toBe(true);
  });
});
