import { useState } from 'react'

export default function CsvPanel({ onExport, onImport }) {
  const [open, setOpen]       = useState(false)
  const [csvText, setCsvText] = useState('')

  const handleImport = async () => {
    if (!csvText.trim()) return
    const ok = await onImport(csvText.trim())
    if (ok) setCsvText('')
  }

  return (
    <div className="csv-panel">
      <button className="csv-toggle" onClick={() => setOpen(o => !o)}>
        {open ? '↑ Cerrar CSV' : '↓ CSV Import / Export'}
      </button>

      {open && (
        <div className="csv-body">
          <p className="csv-hint">Formato: <code>titulo,genero</code></p>
          <textarea
            value={csvText}
            onChange={e => setCsvText(e.target.value)}
            placeholder={"Zelda,Aventura\nFIFA,Deportes"}
            rows={4}
          />
          <div className="csv-actions">
            <button className="btn-primary" onClick={handleImport} disabled={!csvText.trim()}>
              Importar
            </button>
            <button className="btn-ghost" onClick={onExport}>
              Exportar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
