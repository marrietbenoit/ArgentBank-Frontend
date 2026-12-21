const API_URL = 'http://localhost:3001/api/v1'

// Authenticate the user and retrieve the JWT token
export async function loginUser(email, password) {
  const response = await fetch(`${API_URL}/user/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Login failed')
  }

  return data.body.token
}
// Retrieve the authenticated user's profile
export async function getUserProfile(token) {
  const response = await fetch(`${API_URL}/user/profile`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to retrieve user profile')
  }

  return data.body
}
// Update the authenticated user's username
export async function updateUserName(token, userName) {
  const response = await fetch(`${API_URL}/user/profile`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ userName })
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to update username')
  }

  return data.body
}
