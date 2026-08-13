import { IsOptional, validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { IsValidDueDate } from './is-valid-due-date.decorator';

class TestDto {
  @IsOptional()
  @IsValidDueDate()
  dueDate?: string;
}

describe('IsValidDueDate', () => {
  it('is valid with a proper ISO 8601 datetime string', async () => {
    const dto = plainToInstance(TestDto, { dueDate: '2030-01-01T00:00:00.000Z' });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('is invalid for a basic-format date string ("20300101")', async () => {
    const dto = plainToInstance(TestDto, { dueDate: '20300101' });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'dueDate')).toBe(true);
  });

  it('is invalid for a week-date string ("2030-W01-1")', async () => {
    const dto = plainToInstance(TestDto, { dueDate: '2030-W01-1' });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'dueDate')).toBe(true);
  });

  it('is invalid for a calendar-invalid date ("2030-02-30T00:00:00.000Z")', async () => {
    const dto = plainToInstance(TestDto, { dueDate: '2030-02-30T00:00:00.000Z' });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'dueDate')).toBe(true);
  });

  it('is invalid for a non-date string ("not-a-date")', async () => {
    const dto = plainToInstance(TestDto, { dueDate: 'not-a-date' });

    const errors = await validate(dto);

    expect(errors.some((e) => e.property === 'dueDate')).toBe(true);
  });

  it('is valid when the field is undefined (optional)', async () => {
    const dto = plainToInstance(TestDto, {});

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });
});
