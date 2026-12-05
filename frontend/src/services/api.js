const API_BASE_URL = 'http://localhost:8081/api'

// Convert backend errors into readable messages
function getErrorMessage(data, fallback) {
  const detail = data?.detail || data?.error || data?.message

  if (typeof detail === 'string') {
    return detail
  }

  if (Array.isArray(detail)) {
    return detail
      .map((item) => {
        if (typeof item === 'string') return item
        return item?.msg || item?.message || JSON.stringify(item)
      })
      .join(', ')
  }

  if (detail && typeof detail === 'object') {
    return detail.msg || detail.message || JSON.stringify(detail)
  }

  return fallback
}

// Common API request handler
async function apiRequest(path, options = {}, fallback = 'Request failed') {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include',
    ...options,
  })

  let data = {}

  try {
    data = await response.json()
  } catch {
    data = {}
  }

  if (!response.ok) {
    throw new Error(getErrorMessage(data, fallback))
  }

  return data
}

// FOOD RECOGNITION
// FOOD RECOGNITION
export async function predictFood(image) {
  const formData = new FormData()

  // Backend expects the field name "file"
  formData.append('file', image)

  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  })

  const data = await response.json()

  if (!response.ok) {
    const message =
      typeof data.detail === 'string'
        ? data.detail
        : typeof data.error === 'string'
          ? data.error
          : Array.isArray(data.detail)
            ? data.detail.map(item => item.msg || JSON.stringify(item)).join(', ')
            : 'Food recognition failed'

    throw new Error(message)
  }

  return data
}

// CALCULATE NUTRITION
export async function calculateNutrition(foodId, quantity) {
  return apiRequest(
    '/calculate',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        food_id: foodId,
        quantity: Number(quantity),
      }),
    },
    'Nutrition calculation failed'
  )
}

// ADD FOOD TO LOG
export async function addFoodToLog(foodId, quantity, mealType) {
  return apiRequest(
    '/food-log',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        food_id: foodId,
        quantity: Number(quantity),
        meal_type: mealType,
      }),
    },
    'Failed to add food to log'
  )
}

// DASHBOARD
export async function getDashboardData() {
  return apiRequest(
    '/dashboard',
    { method: 'GET' },
    'Failed to load dashboard'
  )
}

// FOOD HISTORY
export async function getFoodHistory(startDate, endDate) {
  const params = new URLSearchParams()

  if (startDate) params.append('from', startDate)
  if (endDate) params.append('to', endDate)

  const query = params.toString()

  return apiRequest(
    `/history${query ? `?${query}` : ''}`,
    { method: 'GET' },
    'Failed to load food history'
  )
}

// UPDATE FOOD LOG
export async function updateFoodLog(logId, quantity, mealType) {
  return apiRequest(
    `/food-log/${logId}`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        quantity: Number(quantity),
        meal_type: mealType,
      }),
    },
    'Failed to update food log'
  )
}

// DELETE FOOD LOG
export async function deleteFoodLog(logId) {
  return apiRequest(
    `/food-log/${logId}`,
    { method: 'DELETE' },
    'Failed to delete food log'
  )
}

// USER PROFILE
export async function getUserProfile() {
  return apiRequest(
    '/auth/me',
    { method: 'GET' },
    'Failed to load profile'
  )
}

// UPDATE USER PROFILE
export async function updateUserProfile(name, dailyCalorieGoal) {
  return apiRequest(
    '/user/profile',
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.trim(),
        daily_calorie_goal: Number(dailyCalorieGoal),
      }),
    },
    'Failed to update profile'
  )
}