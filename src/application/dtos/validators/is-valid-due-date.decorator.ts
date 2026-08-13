import { isISO8601, registerDecorator, ValidationOptions } from 'class-validator';

/**
 * class-validator's IsISO8601 (even in strict mode) accepts a few formats,
 * like basic-format dates ("20300101") and week dates ("2030-W01-1"), that
 * `new Date(...)` cannot parse into a valid Date. Combining the strict ISO
 * 8601 check with Date.parse closes that gap.
 */
export function IsValidDueDate(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isValidDueDate',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: unknown): boolean {
          return typeof value === 'string' && isISO8601(value, { strict: true }) && !Number.isNaN(Date.parse(value));
        },
        defaultMessage(): string {
          return 'dueDate must be a valid ISO 8601 date string';
        },
      },
    });
  };
}
