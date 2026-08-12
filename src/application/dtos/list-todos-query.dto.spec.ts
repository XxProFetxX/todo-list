import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { ListTodosQueryDto } from './list-todos-query.dto';

describe('ListTodosQueryDto', () => {
  it('is valid when empty (overdue is optional)', async () => {
    const dto = plainToInstance(ListTodosQueryDto, {});

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('is valid when overdue is "true"', async () => {
    const dto = plainToInstance(ListTodosQueryDto, { overdue: 'true' });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('is valid when overdue is "false"', async () => {
    const dto = plainToInstance(ListTodosQueryDto, { overdue: 'false' });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('is invalid when overdue is not "true" or "false"', async () => {
    const dto = plainToInstance(ListTodosQueryDto, { overdue: 'yes' });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'overdue')).toBe(true);
  });
});
