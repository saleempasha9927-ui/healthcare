import axios from 'axios'

const mlApi = axios.create({
  baseURL: import.meta.env.VITE_ML_URL || 'http://localhost:5001/api',
  timeout: 15000,
})

export const predictDirect = async (data) => {
  const res = await mlApi.post('/predict', data)
  return res.data
}

export default mlApi
