import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export async function recommend(season, situation) {
  const res = await api.post('/recommend', { season, situation })
  return res.data
}

export async function evaluate(imageBase64, season, situation) {
  const res = await api.post('/evaluate', { image_base64: imageBase64, season, situation })
  return res.data
}

export async function fetchMatrix() {
  const res = await api.get('/matrix')
  return res.data
}
