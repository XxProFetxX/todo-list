import { IsIn, IsOptional } from 'class-validator';

/**
 * `overdue` is intentionally kept as a string validated against 'true'/'false'
 * rather than @IsBoolean(). With the global ValidationPipe's `transform: true`,
 * class-transformer's implicit boolean coercion treats the string 'false' as
 * truthy, which would silently break `GET /todos?overdue=false`.
 */
export class ListTodosQueryDto {
  @IsOptional()
  @IsIn(['true', 'false'])
  overdue?: string;
}
