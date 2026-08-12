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

  describe('dueDate and overdue', () => {
    it('creates a todo without a dueDate when none is provided', async () => {
      const response = await request(app.getHttpServer()).post('/todos').send({ title: 'No due date' }).expect(201);

      expect(response.body.dueDate).toBeUndefined();
      expect(response.body.overdue).toBe(false);
    });

    it('creates a todo with a dueDate and reports overdue: true when it is in the past', async () => {
      const pastDate = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

      const response = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Overdue task', dueDate: pastDate })
        .expect(201);

      expect(response.body.dueDate).toBe(pastDate);
      expect(response.body.overdue).toBe(true);
    });

    it('rejects creation with an invalid dueDate', async () => {
      const response = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Bad due date', dueDate: 'not-a-date' })
        .expect(400);

      expect(response.body.message).toBeDefined();
    });

    it('updates dueDate via PATCH /todos/:id', async () => {
      const createResponse = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Task to update' })
        .expect(201);
      const id = createResponse.body.id;
      const newDueDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

      const updateResponse = await request(app.getHttpServer())
        .patch(`/todos/${id}`)
        .send({ dueDate: newDueDate })
        .expect(200);

      expect(updateResponse.body.dueDate).toBe(newDueDate);
      expect(updateResponse.body.overdue).toBe(false);

      await request(app.getHttpServer()).delete(`/todos/${id}`).expect(204);
    });

    it('a completed todo is never overdue, even if dueDate has passed', async () => {
      const pastDate = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      const createResponse = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Completed overdue task', dueDate: pastDate })
        .expect(201);
      const id = createResponse.body.id;

      const toggleResponse = await request(app.getHttpServer()).patch(`/todos/${id}/toggle`).expect(200);

      expect(toggleResponse.body.completed).toBe(true);
      expect(toggleResponse.body.overdue).toBe(false);

      await request(app.getHttpServer()).delete(`/todos/${id}`).expect(204);
    });

    it('GET /todos?overdue=true returns only overdue, non-completed todos', async () => {
      const pastDate = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      const futureDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

      const overdueTodo = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Overdue and pending', dueDate: pastDate })
        .expect(201);
      const completedOverdueTodo = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Overdue but completed', dueDate: pastDate })
        .expect(201);
      await request(app.getHttpServer()).patch(`/todos/${completedOverdueTodo.body.id}/toggle`).expect(200);
      const futureTodo = await request(app.getHttpServer())
        .post('/todos')
        .send({ title: 'Not overdue', dueDate: futureDate })
        .expect(201);

      const response = await request(app.getHttpServer()).get('/todos?overdue=true').expect(200);

      const ids = response.body.map((todo: { id: string }) => todo.id);
      expect(ids).toContain(overdueTodo.body.id);
      expect(ids).not.toContain(completedOverdueTodo.body.id);
      expect(ids).not.toContain(futureTodo.body.id);

      await request(app.getHttpServer()).delete(`/todos/${overdueTodo.body.id}`).expect(204);
      await request(app.getHttpServer()).delete(`/todos/${completedOverdueTodo.body.id}`).expect(204);
      await request(app.getHttpServer()).delete(`/todos/${futureTodo.body.id}`).expect(204);
    });
  });
});
