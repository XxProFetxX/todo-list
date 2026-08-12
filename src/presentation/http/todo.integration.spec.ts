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

  it('rejects creation with an invalid dueDate', async () => {
    const response = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Buy milk', dueDate: 'not-a-date' })
      .expect(400);

    expect(response.body.message).toEqual(
      expect.arrayContaining([expect.stringContaining('dueDate must be a valid ISO 8601 date string')]),
    );
  });

  it('creates a todo with a dueDate and updates it via PATCH', async () => {
    const futureDate = new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString();
    const createResponse = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Buy milk', dueDate: futureDate })
      .expect(201);

    expect(createResponse.body.dueDate).toBe(futureDate);
    expect(createResponse.body.overdue).toBe(false);
    const id = createResponse.body.id;

    const newDueDate = new Date(Date.now() + 1000 * 60 * 60 * 48).toISOString();
    const updateResponse = await request(app.getHttpServer())
      .patch(`/todos/${id}`)
      .send({ dueDate: newDueDate })
      .expect(200);

    expect(updateResponse.body.dueDate).toBe(newDueDate);

    await request(app.getHttpServer()).delete(`/todos/${id}`).expect(204);
  });

  it('filters GET /todos?overdue=true to only overdue, incomplete todos', async () => {
    const pastDate = new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString();
    const futureDate = new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString();

    const overdueResponse = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Overdue todo', dueDate: pastDate })
      .expect(201);
    const overdueId = overdueResponse.body.id;

    const notOverdueResponse = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Future todo', dueDate: futureDate })
      .expect(201);
    const notOverdueId = notOverdueResponse.body.id;

    const completedOverdueResponse = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Completed overdue todo', dueDate: pastDate })
      .expect(201);
    const completedOverdueId = completedOverdueResponse.body.id;
    await request(app.getHttpServer()).patch(`/todos/${completedOverdueId}/toggle`).expect(200);

    const overdueListResponse = await request(app.getHttpServer()).get('/todos?overdue=true').expect(200);

    const overdueIds = overdueListResponse.body.map((todo: { id: string }) => todo.id);
    expect(overdueIds).toContain(overdueId);
    expect(overdueIds).not.toContain(notOverdueId);
    expect(overdueIds).not.toContain(completedOverdueId);

    await request(app.getHttpServer()).delete(`/todos/${overdueId}`).expect(204);
    await request(app.getHttpServer()).delete(`/todos/${notOverdueId}`).expect(204);
    await request(app.getHttpServer()).delete(`/todos/${completedOverdueId}`).expect(204);
  });
});
