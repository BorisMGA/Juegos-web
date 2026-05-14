import { useState, useEffect, useCallback } from 'react'
import {
  getJuegos, createJuego, updateJuego,
  deleteJuego, exportCSV, importCSV
} from '../api/juegos'

export function useJuegos() {
  const [juegos,  setJuegos]  = useState([])
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)
  const [success, setSuccess] = useState(null)

  const notify = (msg, isError = false) => {
    if (isError) { setError(msg);   setTimeout(() => setError(null),   4000) }
    else         { setSuccess(msg); setTimeout(() => setSuccess(null), 3000) }
  }

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await getJuegos()
      setJuegos(data)
    } catch {
      notify('Error al cargar juegos', true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const crear = async (juego) => {
    try {
      await createJuego(juego)
      notify('Juego creado correctamente')
      load()
      return true
    } catch {
      notify('Error al crear juego', true)
      return false
    }
  }

  const actualizar = async (id, juego) => {
    try {
      await updateJuego(id, juego)
      notify('Juego actualizado correctamente')
      load()
      return true
    } catch {
      notify('Error al actualizar juego', true)
      return false
    }
  }

  const eliminar = async (id) => {
    try {
      await deleteJuego(id)
      notify('Juego eliminado')
      load()
    } catch {
      notify('Error al eliminar juego', true)
    }
  }

  const exportar = async () => {
    try {
      const { data } = await exportCSV()
      const blob = new Blob([data], { type: 'text/csv' })
      const url  = URL.createObjectURL(blob)
      const a    = document.createElement('a')
      a.href = url; a.download = 'juegos.csv'; a.click()
      URL.revokeObjectURL(url)
      notify('CSV exportado')
    } catch {
      notify('Error al exportar', true)
    }
  }

  const importar = async (csvText) => {
    try {
      await importCSV(csvText)
      notify('CSV importado correctamente')
      load()
      return true
    } catch {
      notify('Error al importar CSV', true)
      return false
    }
  }

  return { juegos, loading, error, success, crear, actualizar, eliminar, exportar, importar, reload: load }
}
