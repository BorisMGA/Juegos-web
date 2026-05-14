import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import JuegoForm from '../../components/JuegoForm'

const onSubmit = vi.fn()
const onCancel = vi.fn()

beforeEach(() => {
  onSubmit.mockReset()
  onCancel.mockReset()
})

describe('JuegoForm — modo creación (editing=null)', () => {
  it('muestra el título "Agregar juego"', () => {
    render(<JuegoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByText(/Agregar juego/i)).toBeInTheDocument()
  })

  it('muestra los campos título y género vacíos', () => {
    render(<JuegoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByLabelText(/título/i)).toHaveValue('')
    expect(screen.getByLabelText(/género/i)).toHaveValue('')
  })

  it('no muestra el botón Cancelar en modo creación', () => {
    render(<JuegoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.queryByText(/cancelar/i)).not.toBeInTheDocument()
  })

  it('actualiza el campo título al escribir', async () => {
    render(<JuegoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    const input = screen.getByLabelText(/título/i)
    await userEvent.type(input, 'Zelda')
    expect(input).toHaveValue('Zelda')
  })

  it('actualiza el campo género al escribir', async () => {
    render(<JuegoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    const input = screen.getByLabelText(/género/i)
    await userEvent.type(input, 'Aventura')
    expect(input).toHaveValue('Aventura')
  })

  it('llama onSubmit con los datos correctos al enviar', async () => {
    onSubmit.mockResolvedValue(true)
    render(<JuegoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/título/i), 'Zelda')
    await userEvent.type(screen.getByLabelText(/género/i), 'Aventura')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ titulo: 'Zelda', genero: 'Aventura' })
    })
  })

  it('limpia el formulario después de un submit exitoso', async () => {
    onSubmit.mockResolvedValue(true)
    render(<JuegoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/título/i), 'Zelda')
    await userEvent.type(screen.getByLabelText(/género/i), 'Aventura')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    await waitFor(() => {
      expect(screen.getByLabelText(/título/i)).toHaveValue('')
      expect(screen.getByLabelText(/género/i)).toHaveValue('')
    })
  })

  it('NO llama onSubmit si título está vacío', async () => {
    render(<JuegoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/género/i), 'Aventura')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('NO llama onSubmit si género está vacío', async () => {
    render(<JuegoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/título/i), 'Zelda')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('NO limpia el formulario si onSubmit retorna false', async () => {
    onSubmit.mockResolvedValue(false)
    render(<JuegoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/título/i), 'Zelda')
    await userEvent.type(screen.getByLabelText(/género/i), 'Aventura')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    await waitFor(() => {
      expect(screen.getByLabelText(/título/i)).toHaveValue('Zelda')
    })
  })
})

describe('JuegoForm — modo edición (editing != null)', () => {
  const juego = { id: 1, titulo: 'God of War', genero: 'Acción' }

  it('muestra el título "Editar juego"', () => {
    render(<JuegoForm editing={juego} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByText(/Editar juego/i)).toBeInTheDocument()
  })

  it('precarga los campos con los datos del juego', () => {
    render(<JuegoForm editing={juego} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByLabelText(/título/i)).toHaveValue('God of War')
    expect(screen.getByLabelText(/género/i)).toHaveValue('Acción')
  })

  it('muestra el botón Cancelar en modo edición', () => {
    render(<JuegoForm editing={juego} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByText(/cancelar/i)).toBeInTheDocument()
  })

  it('llama onCancel al hacer click en Cancelar', async () => {
    render(<JuegoForm editing={juego} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.click(screen.getByText(/cancelar/i))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('llama onSubmit con los datos actualizados', async () => {
    onSubmit.mockResolvedValue(true)
    render(<JuegoForm editing={juego} onSubmit={onSubmit} onCancel={onCancel} />)
    const tituloInput = screen.getByLabelText(/título/i)
    await userEvent.clear(tituloInput)
    await userEvent.type(tituloInput, 'God of War Ragnarök')
    fireEvent.submit(screen.getByRole('button', { name: /guardar/i }).closest('form'))
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ titulo: 'God of War Ragnarök', genero: 'Acción' })
    })
  })
})
