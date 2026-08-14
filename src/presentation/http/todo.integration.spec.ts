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

  it('marks a created todo as overdue when its dueDate is in the past', async () => {
    const pastDueDate = new Date(Date.now() - 60_000).toISOString();

    const response = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Overdue task', dueDate: pastDueDate })
      .expect(201);

    expect(response.body.overdue).toBe(true);

    await request(app.getHttpServer()).delete(`/todos/${response.body.id}`).expect(204);
  });

  it('does not mark a created todo as overdue when its dueDate is in the future', async () => {
    const futureDueDate = new Date(Date.now() + 60_000).toISOString();

    const response = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Future task', dueDate: futureDueDate })
      .expect(201);

    expect(response.body.overdue).toBe(false);
  });

  it('marks an overdue todo as not overdue once it is toggled to completed', async () => {
    const pastDueDate = new Date(Date.now() - 60_000).toISOString();

    const createResponse = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Overdue task', dueDate: pastDueDate })
      .expect(201);
    const id = createResponse.body.id;

    const toggleResponse = await request(app.getHttpServer()).patch(`/todos/${id}/toggle`).expect(200);

    expect(toggleResponse.body.completed).toBe(true);
    expect(toggleResponse.body.overdue).toBe(false);
  });

  it('updates dueDate via PATCH /todos/:id', async () => {
    const createResponse = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Task with due date' })
      .expect(201);
    const id = createResponse.body.id;
    const newDueDate = new Date(Date.now() + 60_000).toISOString();

    const updateResponse = await request(app.getHttpServer())
      .patch(`/todos/${id}`)
      .send({ dueDate: newDueDate })
      .expect(200);

    expect(new Date(updateResponse.body.dueDate).toISOString()).toBe(newDueDate);
  });

  it('returns 400 when creating a todo with an invalid dueDate string', async () => {
    await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Bad date task', dueDate: 'not-a-date' })
      .expect(400);
  });

  it('filters to only overdue and not-completed todos via GET /todos?overdue=true', async () => {
    const pastDueDate = new Date(Date.now() - 60_000).toISOString();
    const futureDueDate = new Date(Date.now() + 60_000).toISOString();

    const overdueResponse = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Overdue and incomplete', dueDate: pastDueDate })
      .expect(201);

    await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Due in the future', dueDate: futureDueDate })
      .expect(201);

    const completedOverdueResponse = await request(app.getHttpServer())
      .post('/todos')
      .send({ title: 'Overdue but completed', dueDate: pastDueDate })
      .expect(201);
    await request(app.getHttpServer())
      .patch(`/todos/${completedOverdueResponse.body.id}/toggle`)
      .expect(200);

    const filteredResponse = await request(app.getHttpServer()).get('/todos?overdue=true').expect(200);

    expect(filteredResponse.body).toHaveLength(1);
    expect(filteredResponse.body[0].id).toBe(overdueResponse.body.id);
    expect(filteredResponse.body[0].overdue).toBe(true);
  });
});
