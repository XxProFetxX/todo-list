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
});
