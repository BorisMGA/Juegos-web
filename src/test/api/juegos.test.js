import { beforeAll, afterEach, afterAll, describe, it, expect } from 'vitest'
import { server } from '../mocks/server'
import {
  getJuegos, createJuego, updateJuego,
  deleteJuego, exportCSV, importCSV
} from '../../api/juegos'

beforeAll(() => server.listen({ onUnhandledRequest: 'warn' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('API — juegos.js', () => {
  it('getJuegos retorna la lista de juegos', async () => {
    const { data } = await getJuegos()
    expect(data).toHaveLength(3)
    expect(data[0]).toMatchObject({ id: 1, titulo: 'The Legend of Zelda', genero: 'Aventura' })
  })

  it('createJuego envía POST y retorna el juego creado', async () => {
    const { data } = await createJuego({ titulo: 'Minecraft', genero: 'Sandbox' })
    expect(data).toMatchObject({ id: 99, titulo: 'Minecraft', genero: 'Sandbox' })
  })

  it('updateJuego envía PUT con el id correcto', async () => {
    const { data } = await updateJuego(1, { titulo: 'Zelda 2', genero: 'Aventura' })
    expect(data).toMatchObject({ id: 1, titulo: 'Zelda 2', genero: 'Aventura' })
  })

  it('deleteJuego envía DELETE y retorna 200', async () => {
    const res = await deleteJuego(1)
    expect(res.status).toBe(200)
  })

  it('exportCSV retorna texto CSV', async () => {
    const { data } = await exportCSV()
    expect(data).toContain('The Legend of Zelda,Aventura')
  })

  it('importCSV envía POST con texto plano', async () => {
    const res = await importCSV('Zelda,Aventura\nFIFA 25,Deportes')
    expect(res.status).toBe(200)
  })
})
