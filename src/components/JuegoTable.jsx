export default function JuegoTable({ juegos, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="empty">
        <div className="spinner" />
      </div>
    )
  }

  if (juegos.length === 0) {
    return (
      <div className="empty">
        <p className="empty-icon">🕹</p>
        <p className="empty-text">No hay juegos aún.</p>
        <p className="empty-sub">Agrega el primero desde el panel izquierdo.</p>
      </div>
    )
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Título</th>
            <th>Género</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {juegos.map((j, i) => (
            <tr key={j.id}>
              <td className="td-num">{String(i + 1).padStart(2, '0')}</td>
              <td className="td-title">{j.titulo}</td>
              <td><span className="tag">{j.genero}</span></td>
              <td className="td-actions">
                <button className="act-btn" onClick={() => onEdit(j)} title="Editar">✏</button>
                <button
                  className="act-btn act-del"
                  title="Eliminar"
                  onClick={() => {
                    if (window.confirm(`¿Eliminar "${j.titulo}"?`)) onDelete(j.id)
                  }}
                >✕</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
