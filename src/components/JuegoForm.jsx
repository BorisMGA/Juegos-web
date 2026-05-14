import { useState, useEffect } from 'react'

const EMPTY = { titulo: '', genero: '' }

export default function JuegoForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY)

  useEffect(() => {
    setForm(editing ? { titulo: editing.titulo, genero: editing.genero } : EMPTY)
  }, [editing])

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (!form.titulo.trim() || !form.genero.trim()) return
    const ok = await onSubmit(form)
    if (ok && !editing) setForm(EMPTY)
  }

  return (
    <form className="side-form" onSubmit={submit}>
      <p className="side-form-title">{editing ? 'Editar juego' : 'Agregar juego'}</p>

      <div className="field">
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo" name="titulo" value={form.titulo}
          onChange={handle} placeholder="Ej: Zelda"
          required autoComplete="off"
        />
      </div>

      <div className="field">
        <label htmlFor="genero">Género</label>
        <input
          id="genero" name="genero" value={form.genero}
          onChange={handle} placeholder="Ej: Aventura"
          required autoComplete="off"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {editing ? 'Guardar' : 'Agregar'}
        </button>
        {editing && (
          <button type="button" className="btn-ghost" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
