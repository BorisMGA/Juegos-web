import { http, HttpResponse } from 'msw'

export const JUEGOS = [
  { id: 1, titulo: 'The Legend of Zelda', genero: 'Aventura'  },
  { id: 2, titulo: 'God of War',          genero: 'Acción'    },
  { id: 3, titulo: 'FIFA 25',             genero: 'Deportes'  },
]

export const handlers = [
  http.get('/juegos',           () => HttpResponse.json(JUEGOS)),
  http.post('/juegos',          async ({ request }) => {
    const body = await request.json()
    return HttpResponse.json({ id: 99, ...body }, { status: 200 })
  }),
  http.put('/juegos/:id',       async ({ params, request }) => {
    const body = await request.json()
    return HttpResponse.json({ id: Number(params.id), ...body })
  }),
  http.delete('/juegos/:id',    () => new HttpResponse(null, { status: 200 })),
  http.get('/juegos/export',    () =>
    new HttpResponse('The Legend of Zelda,Aventura\nGod of War,Acción', {
      headers: { 'Content-Type': 'text/plain' }
    })
  ),
  http.post('/juegos/import',   () => new HttpResponse(null, { status: 200 })),
]
