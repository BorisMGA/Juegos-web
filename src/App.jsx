import { useState } from 'react'
import { useJuegos } from './hooks/useJuegos'
import JuegoForm  from './components/JuegoForm'
import JuegoTable from './components/JuegoTable'
import CsvPanel   from './components/CsvPanel'

export default function App() {
  const {
    juegos, loading, error, success,
    crear, actualizar, eliminar, exportar, importar
  } = useJuegos()

  const [editing, setEditing] = useState(null)

  const handleSubmit = async (form) => {
    if (editing) {
      const ok = await actualizar(editing.id, form)
      if (ok) setEditing(null)
      return ok
    }
    return crear(form)
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">🎮</span>
          <span className="brand-name">Juegos</span>
        </div>

        <div className="sidebar-stats">
          <div className="stat">
            <span className="stat-value">{juegos.length}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat">
            <span className="stat-value">{new Set(juegos.map(j => j.genero)).size}</span>
            <span className="stat-label">Géneros</span>
          </div>
        </div>

        <JuegoForm
          editing={editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />

        <CsvPanel onExport={exportar} onImport={importar} />
      </aside>

      <main className="main">
        <div className="main-header">
          <div>
            <h1 className="main-title">Biblioteca de Juegos</h1>
            <p className="main-sub">Spring Boot · PostgreSQL · React</p>
          </div>
          {loading && <span className="loading-dot" />}
        </div>

        {error   && <div className="toast toast-error">⚠ {error}</div>}
        {success && <div className="toast toast-success">✓ {success}</div>}

        <JuegoTable
          juegos={juegos}
          loading={loading}
          onEdit={setEditing}
          onDelete={eliminar}
        />
      </main>
    </div>
  )
}
