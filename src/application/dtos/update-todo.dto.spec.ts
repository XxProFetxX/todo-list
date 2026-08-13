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

  it('is valid with a proper ISO 8601 dueDate', async () => {
    const dto = plainToInstance(UpdateTodoDto, { dueDate: '2030-01-01T00:00:00.000Z' });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('is invalid when dueDate is not a valid ISO 8601 string', async () => {
    const dto = plainToInstance(UpdateTodoDto, { dueDate: 'not-a-date' });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'dueDate')).toBe(true);
  });

  it('is invalid when dueDate is a basic-format date string ("20300101")', async () => {
    const dto = plainToInstance(UpdateTodoDto, { dueDate: '20300101' });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'dueDate')).toBe(true);
  });

  it('is invalid when dueDate is a calendar-invalid date ("2030-02-30T00:00:00.000Z")', async () => {
    const dto = plainToInstance(UpdateTodoDto, { dueDate: '2030-02-30T00:00:00.000Z' });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'dueDate')).toBe(true);
  });
});
