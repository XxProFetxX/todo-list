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

  it('creating a todo with a future dueDate has overdue: false', async () => {
    const futureDueDate = new Date(Date.now() + 1000 * 60 * 60).toISOString();

    const response = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Buy milk', dueDate: futureDueDate })
      .expect(201);

    expect(response.body.dueDate).toBe(futureDueDate);
    expect(response.body.overdue).toBe(false);

    await request(app.getHttpServer()).delete(`/todos/${response.body.id}`).expect(204);
  });

  it('creating a todo with a past dueDate has overdue: true', async () => {
    const pastDueDate = new Date(Date.now() - 1000 * 60 * 60).toISOString();

    const response = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Buy milk', dueDate: pastDueDate })
      .expect(201);

    expect(response.body.overdue).toBe(true);

    await request(app.getHttpServer()).delete(`/todos/${response.body.id}`).expect(204);
  });

  it('PATCH can update dueDate', async () => {
    const createResponse = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Buy milk' })
      .expect(201);
    const id = createResponse.body.id;
    expect(createResponse.body.dueDate).toBeUndefined();

    const futureDueDate = new Date(Date.now() + 1000 * 60 * 60).toISOString();
    const updateResponse = await request(app.getHttpServer())
      .patch(`/todos/${id}`)
      .send({ dueDate: futureDueDate })
      .expect(200);

    expect(updateResponse.body.dueDate).toBe(futureDueDate);

    await request(app.getHttpServer()).delete(`/todos/${id}`).expect(204);
  });

  it('GET /todos?overdue=true returns only overdue, non-completed todos', async () => {
    const pastDueDate = new Date(Date.now() - 1000 * 60 * 60).toISOString();

    const overdueResponse = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Overdue todo', dueDate: pastDueDate })
      .expect(201);
    const notOverdueResponse = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Not overdue todo' })
      .expect(201);

    const listResponse = await request(app.getHttpServer()).get('/todos?overdue=true').expect(200);

    const ids = listResponse.body.map((todo: { id: string }) => todo.id);
    expect(ids).toContain(overdueResponse.body.id);
    expect(ids).not.toContain(notOverdueResponse.body.id);
    expect(listResponse.body.every((todo: { overdue: boolean }) => todo.overdue === true)).toBe(true);

    await request(app.getHttpServer()).delete(`/todos/${overdueResponse.body.id}`).expect(204);
    await request(app.getHttpServer()).delete(`/todos/${notOverdueResponse.body.id}`).expect(204);
  });

  it('a completed todo with a past dueDate is never overdue', async () => {
    const pastDueDate = new Date(Date.now() - 1000 * 60 * 60).toISOString();

    const createResponse = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Buy milk', dueDate: pastDueDate })
      .expect(201);
    const id = createResponse.body.id;
    expect(createResponse.body.overdue).toBe(true);

    const toggleResponse = await request(app.getHttpServer()).patch(`/todos/${id}/toggle`).expect(200);

    expect(toggleResponse.body.completed).toBe(true);
    expect(toggleResponse.body.overdue).toBe(false);

    await request(app.getHttpServer()).delete(`/todos/${id}`).expect(204);
  });

  it('rejects creation with an invalid dueDate string', async () => {
    const response = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Buy milk', dueDate: 'not-a-date' })
      .expect(400);

    expect(response.body.message).toBeDefined();
  });

  it('rejects creation with a basic-format dueDate string ("20300101") that Date cannot parse', async () => {
    const response = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Buy milk', dueDate: '20300101' })
      .expect(400);

    expect(response.body.message).toBeDefined();
  });
});
