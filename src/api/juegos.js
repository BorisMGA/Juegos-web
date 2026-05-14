import axios from 'axios'

const api = axios.create({ baseURL: `/juegos` })

export const getJuegos   = ()           => api.get('')
export const createJuego = (data)       => api.post('', data)
export const updateJuego = (id, data)   => api.put(`/${id}`, data)
export const deleteJuego = (id)         => api.delete(`/${id}`)
export const exportCSV   = ()           => api.get('/export', { responseType: 'text' })
export const importCSV   = (csvText)    => api.post('/import', csvText, {
  headers: { 'Content-Type': 'text/plain' }
})
