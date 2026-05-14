import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, afterEach, afterAll, describe, it, expect, vi } from 'vitest'
import { http, HttpResponse } from 'msw'
import { server } from './mocks/server'
import App from '../App'

global.URL.createObjectURL = vi.fn(() => 'blob:mock-url')
global.URL.revokeObjectURL = vi.fn()

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('App — renderizado inicial', () => {
  it('muestra el título principal', async () => {
    render(<App />)
    expect(screen.getByText(/Biblioteca de Juegos/i)).toBeInTheDocument()
  })

  it('muestra el brand en el sidebar', () => {
    render(<App />)
    expect(screen.getByText(/^Juegos$/i)).toBeInTheDocument()
  })

  it('muestra los juegos después de cargar', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getByText('The Legend of Zelda')).toBeInTheDocument())
    expect(screen.getByText('God of War')).toBeInTheDocument()
  })

  it('muestra el contador de juegos', async () => {
    render(<App />)
    await waitFor(() => {
      const statNums = document.querySelectorAll('.stat-value')
      expect(statNums[0]?.textContent).toBe('3')
    })
  })

  it('muestra el formulario de agregar', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getByText(/Agregar juego/i)).toBeInTheDocument())
  })

  it('muestra el panel CSV', async () => {
    render(<App />)
    await waitFor(() =>
      expect(screen.getByText(/CSV Import \/ Export/i)).toBeInTheDocument()
    )
  })
})

describe('App — alertas', () => {
  it('muestra alerta de error si la carga falla', async () => {
    server.use(http.get('/juegos', () => HttpResponse.error()))
    render(<App />)
    await waitFor(() =>
      expect(screen.getByText((c) => c.includes('Error al cargar'))).toBeInTheDocument(),
      { timeout: 3000 }
    )
  })
})

describe('App — flujo de creación', () => {
  it('crea un juego y muestra mensaje de éxito', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getByLabelText(/título/i)).toBeInTheDocument())
    await userEvent.type(screen.getByLabelText(/título/i), 'Minecraft')
    await userEvent.type(screen.getByLabelText(/género/i), 'Sandbox')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    await waitFor(() =>
      expect(screen.getByText(/creado correctamente/i)).toBeInTheDocument()
    )
  })
})

describe('App — flujo de edición', () => {
  it('activa el modo edición al hacer click en Editar', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getAllByTitle('Editar').length).toBeGreaterThan(0))
    fireEvent.click(screen.getAllByTitle('Editar')[0])
    await waitFor(() =>
      expect(screen.getByText(/Editar juego/i)).toBeInTheDocument()
    )
  })

  it('cancela la edición', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getAllByTitle('Editar').length).toBeGreaterThan(0))
    fireEvent.click(screen.getAllByTitle('Editar')[0])
    await waitFor(() => expect(screen.getByText(/Cancelar/i)).toBeInTheDocument())
    await userEvent.click(screen.getByText(/Cancelar/i))
    await waitFor(() =>
      expect(screen.getByText(/Agregar juego/i)).toBeInTheDocument()
    )
  })

  it('guarda la edición', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getAllByTitle('Editar').length).toBeGreaterThan(0))
    fireEvent.click(screen.getAllByTitle('Editar')[0])
    await waitFor(() => expect(screen.getByText(/Editar juego/i)).toBeInTheDocument())
    fireEvent.submit(screen.getByRole('button', { name: /guardar/i }).closest('form'))
    await waitFor(() =>
      expect(screen.getByText(/actualizado correctamente/i)).toBeInTheDocument()
    )
  })
})

describe('App — flujo de eliminación', () => {
  it('elimina un juego al confirmar', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    render(<App />)
    await waitFor(() => expect(screen.getAllByTitle('Eliminar').length).toBeGreaterThan(0))
    fireEvent.click(screen.getAllByTitle('Eliminar')[0])
    await waitFor(() =>
      expect(screen.getByText(/eliminado/i)).toBeInTheDocument()
    )
    vi.restoreAllMocks()
  })
})
