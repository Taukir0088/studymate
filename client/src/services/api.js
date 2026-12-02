const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export function getToken() {
  return localStorage.getItem('token')
}

export function saveToken(token) {
  localStorage.setItem('token', token)
}

export function clearToken() {
  localStorage.removeItem('token')
}

// One helper used for every request to the backend
export async function apiRequest(path, options = {}) {
  const token = getToken()
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`

  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    })
  } catch (error) {
    throw new Error('Cannot reach the server. Is it running?')
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const err = new Error(data.message || 'Something went wrong.')
    err.status = response.status
    throw err
  }

  return data
}