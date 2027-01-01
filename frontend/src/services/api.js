const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Auth API
export const login = async (email, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  return response.json()
}

export const verifyToken = async (token) => {
  const response = await fetch(`${API_URL}/auth/verify`, {
    headers: { Authorization: `Bearer ${token}` }
  })
  return response.json()
}

// Admin API
export const getNavigation = async (token) => {
  const response = await fetch(`${API_URL}/admin/navigation`, {
    headers: { Authorization: `Bearer ${token}` }
  })
  return response.json()
}

export const createNavigation = async (data, token) => {
  const response = await fetch(`${API_URL}/admin/navigation`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  })
  return response.json()
}

export const updateNavigation = async (id, data, token) => {
  const response = await fetch(`${API_URL}/admin/navigation/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  })
  return response.json()
}

export const deleteNavigation = async (id, token) => {
  const response = await fetch(`${API_URL}/admin/navigation/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  })
  return response.json()
}

export const getCategories = async (token) => {
  const response = await fetch(`${API_URL}/admin/categories`, {
    headers: { Authorization: `Bearer ${token}` }
  })
  return response.json()
}

export const createCategory = async (data, token) => {
  const response = await fetch(`${API_URL}/admin/categories`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  })
  return response.json()
}

export const updateCategory = async (id, data, token) => {
  const response = await fetch(`${API_URL}/admin/categories/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  })
  return response.json()
}

export const deleteCategory = async (id, token) => {
  const response = await fetch(`${API_URL}/admin/categories/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  })
  return response.json()
}

export const getArticles = async (token) => {
  const response = await fetch(`${API_URL}/admin/articles`, {
    headers: { Authorization: `Bearer ${token}` }
  })
  return response.json()
}

export const createArticle = async (data, token) => {
  const response = await fetch(`${API_URL}/admin/articles`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  })
  return response.json()
}

export const updateArticle = async (id, data, token) => {
  const response = await fetch(`${API_URL}/admin/articles/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  })
  return response.json()
}

export const deleteArticle = async (id, token) => {
  const response = await fetch(`${API_URL}/admin/articles/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  })
  return response.json()
}

export const getWebsiteSettings = async (token) => {
  const response = await fetch(`${API_URL}/admin/website-settings`, {
    headers: { Authorization: `Bearer ${token}` }
  })
  return response.json()
}

export const updateWebsiteSettings = async (data, token) => {
  const response = await fetch(`${API_URL}/admin/website-settings`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  })
  return response.json()
}
