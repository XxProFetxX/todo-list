import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { UpdateTodoDto } from './update-todo.dto';

describe('UpdateTodoDto', () => {
  it('is valid when empty (all fields optional)', async () => {
    const dto = plainToInstance(UpdateTodoDto, {});

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('is valid with only title', async () => {
    const dto = plainToInstance(UpdateTodoDto, { title: 'New title' });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('is valid with only description', async () => {
    const dto = plainToInstance(UpdateTodoDto, { description: 'New description' });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('is invalid when title is an empty string', async () => {
    const dto = plainToInstance(UpdateTodoDto, { title: '' });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'title')).toBe(true);
  });

  it('is invalid when title is not a string', async () => {
    const dto = plainToInstance(UpdateTodoDto, { title: 123 });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'title')).toBe(true);
  });

  it('is invalid when description is not a string', async () => {
    const dto = plainToInstance(UpdateTodoDto, { description: 123 });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'description')).toBe(true);
  });
});
