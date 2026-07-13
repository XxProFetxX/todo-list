import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../../app.module';

describe('Todo HTTP API (integration)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('returns an empty list initially', async () => {
    const response = await request(app.getHttpServer()).get('/todos').expect(200);

    expect(response.body).toEqual([]);
  });

  it('rejects creation without a title', async () => {
    await request(app.getHttpServer()).post('/todos').send({}).expect(400);
  });

  it('supports the full lifecycle: create, get, list, update, toggle, delete', async () => {
    const createResponse = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Buy milk', description: '2 liters' })
      .expect(201);

    expect(createResponse.body).toMatchObject({
      title: 'Buy milk',
      description: '2 liters',
      completed: false,
    });
    const id = createResponse.body.id;
    expect(id).toBeTruthy();

    await request(app.getHttpServer()).get(`/todos/${id}`).expect(200).expect((res) => {
      expect(res.body.title).toBe('Buy milk');
    });

    const listResponse = await request(app.getHttpServer()).get('/todos').expect(200);
    expect(listResponse.body).toHaveLength(1);

    const updateResponse = await request(app.getHttpServer())
      .patch(`/todos/${id}`)
      .send({ title: 'Buy bread' })
      .expect(200);
    expect(updateResponse.body.title).toBe('Buy bread');

    const toggleResponse = await request(app.getHttpServer()).patch(`/todos/${id}/toggle`).expect(200);
    expect(toggleResponse.body.completed).toBe(true);

    await request(app.getHttpServer()).delete(`/todos/${id}`).expect(204);

    await request(app.getHttpServer()).get(`/todos/${id}`).expect(404);
  });

  it('returns 404 when getting a non-existent todo', async () => {
    await request(app.getHttpServer()).get('/todos/does-not-exist').expect(404);
  });

  it('returns 404 when updating a non-existent todo', async () => {
    await request(app.getHttpServer()).patch('/todos/does-not-exist').send({ title: 'X' }).expect(404);
  });

  it('returns 404 when toggling a non-existent todo', async () => {
    await request(app.getHttpServer()).patch('/todos/does-not-exist/toggle').expect(404);
  });

  it('returns 404 when deleting a non-existent todo', async () => {
    await request(app.getHttpServer()).delete('/todos/does-not-exist').expect(404);
  });

  describe('GET /todos/overdue', () => {
    it('includes a todo with a past dueDate that is not completed', async () => {
      const createResponse = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Overdue task', dueDate: '2000-01-01T00:00:00.000Z' })
        .expect(201);
      const id = createResponse.body.id;

      const overdueResponse = await request(app.getHttpServer()).get('/todos/overdue').expect(200);

      expect(overdueResponse.body.some((todo: { id: string }) => todo.id === id)).toBe(true);

      await request(app.getHttpServer()).delete(`/todos/${id}`).expect(204);
    });

    it('excludes a todo with a past dueDate that is completed', async () => {
      const createResponse = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Completed overdue task', dueDate: '2000-01-01T00:00:00.000Z' })
        .expect(201);
      const id = createResponse.body.id;

      await request(app.getHttpServer()).patch(`/todos/${id}/toggle`).expect(200);

      const overdueResponse = await request(app.getHttpServer()).get('/todos/overdue').expect(200);

      expect(overdueResponse.body.some((todo: { id: string }) => todo.id === id)).toBe(false);

      await request(app.getHttpServer()).delete(`/todos/${id}`).expect(204);
    });
  });
});
