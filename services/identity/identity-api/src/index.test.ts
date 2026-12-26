import { serve, type HttpBindings } from '@hono/node-server';
import { expect, test, vi } from 'vitest';
import './index';

vi.mock('@hono/node-server', () => ({ serve: vi.fn() }));

const request = (path: string, method = 'GET') => {
  const [{ fetch }] = vi.mocked(serve).mock.calls[0];
  return fetch(
    new Request(`http://localhost${path}`, method === 'GET' ? {} : { method, body: '{}' }),
    {} as HttpBindings,
  ) as Promise<Response>;
};

test('the health routes answer', async () => {
  for (const path of ['/health', '/health/live', '/health/ready']) {
    expect((await request(path)).status, path).toBe(200);
  }
});

test('the API index only advertises reachable endpoints', async () => {
  const { endpoints } = await (await request('/')).json() as { endpoints: string[] };
  expect(endpoints).toEqual(expect.arrayContaining(['/health', '/api/users']));
  for (const path of endpoints) {
    const response = await request(path, path.startsWith('/api/auth/') ? 'POST' : 'GET');
    expect(response.ok, path).toBe(true);
  }
});
