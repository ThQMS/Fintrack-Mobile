import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('*/transactions', () => HttpResponse.json([])),
  http.post('*/transactions', async ({ request }: { request: Request }) => {
    const body = await request.json();
    return HttpResponse.json(body, { status: 201 });
  }),
];
