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

  describe('due dates and overdue filtering', () => {
    it('creates a todo without a dueDate when none is sent', async () => {
      const response = await request(app.getHttpServer()).post('/todos').send({ title: 'No due date' }).expect(201);

      expect(response.body.dueDate).toBeUndefined();
      expect(response.body.overdue).toBe(false);
    });

    it('creates a todo with a dueDate in the past and marks it overdue', async () => {
      const response = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Overdue task', dueDate: '2000-01-01T00:00:00.000Z' })
        .expect(201);

      expect(response.body.dueDate).toBe('2000-01-01T00:00:00.000Z');
      expect(response.body.overdue).toBe(true);
    });

    it('rejects an invalid dueDate with 400 and a descriptive message', async () => {
      const response = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Bad date', dueDate: 'not-a-date' })
        .expect(400);

      expect(response.body.message.join(' ')).toMatch(/dueDate/);
    });

    it('updates the dueDate of an existing todo via PATCH', async () => {
      const createResponse = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Set later' })
        .expect(201);
      const id = createResponse.body.id;

      const updateResponse = await request(app.getHttpServer())
        .patch(`/todos/${id}`)
        .send({ dueDate: '2000-01-01T00:00:00.000Z' })
        .expect(200);

      expect(updateResponse.body.dueDate).toBe('2000-01-01T00:00:00.000Z');
      expect(updateResponse.body.overdue).toBe(true);
    });

    it('never marks a completed todo as overdue, even with a past dueDate', async () => {
      const createResponse = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Completed overdue', dueDate: '2000-01-01T00:00:00.000Z' })
        .expect(201);
      const id = createResponse.body.id;

      const toggleResponse = await request(app.getHttpServer()).patch(`/todos/${id}/toggle`).expect(200);

      expect(toggleResponse.body.completed).toBe(true);
      expect(toggleResponse.body.overdue).toBe(false);
    });

    it('GET /todos?overdue=true returns only overdue, non-completed todos', async () => {
      const overdue = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Overdue', dueDate: '2000-01-01T00:00:00.000Z' })
        .expect(201);

      const overdueCompleted = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Overdue but completed', dueDate: '2000-01-01T00:00:00.000Z' })
        .expect(201);
      await request(app.getHttpServer()).patch(`/todos/${overdueCompleted.body.id}/toggle`).expect(200);

      const future = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Future', dueDate: '2099-01-01T00:00:00.000Z' })
        .expect(201);

      const noDueDate = await request(app.getHttpServer()).post('/todos').send({ title: 'No due date' }).expect(201);

      const response = await request(app.getHttpServer()).get('/todos').query({ overdue: 'true' }).expect(200);

      const returnedIds = response.body.map((todo: { id: string }) => todo.id);
      expect(returnedIds).toContain(overdue.body.id);
      expect(returnedIds).not.toContain(overdueCompleted.body.id);
      expect(returnedIds).not.toContain(future.body.id);
      expect(returnedIds).not.toContain(noDueDate.body.id);
      expect(response.body.every((todo: { overdue: boolean }) => todo.overdue === true)).toBe(true);
    });
  });
});
