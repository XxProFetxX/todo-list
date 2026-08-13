import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { ListTodosQueryDto } from './list-todos-query.dto';

describe('ListTodosQueryDto', () => {
  it('is valid when empty', async () => {
    const dto = plainToInstance(ListTodosQueryDto, {});

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
    expect(dto.overdue).toBeUndefined();
  });

  it('transforms the overdue query string "true" into a boolean', async () => {
    const dto = plainToInstance(ListTodosQueryDto, { overdue: 'true' });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
    expect(dto.overdue).toBe(true);
  });

  it('transforms the overdue query string "false" into a boolean', async () => {
    const dto = plainToInstance(ListTodosQueryDto, { overdue: 'false' });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
    expect(dto.overdue).toBe(false);
  });
});
