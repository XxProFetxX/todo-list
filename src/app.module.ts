import { Module } from '@nestjs/common';
import { TodoModule } from './presentation/http/todo.module';

@Module({
  imports: [TodoModule],
})
export class AppModule {}
