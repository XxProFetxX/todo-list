import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { IsValidDueDate } from './validators/is-valid-due-date.decorator';

export class CreateTodoDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsValidDueDate()
  dueDate?: string;
}
