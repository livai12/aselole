// API client configuration and endpoints for Library Catalog

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"

export interface AuthResponse {
  token: string
  user: {
    id: string
    email: string
    fullName?: string
  }
}

export interface ApiError {
  message: string
  code?: string
}

/**
 * Handle API responses and errors
 */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Unknown error" }))
    throw new ApiError(error.message || `HTTP ${response.status}`, error.code)
  }
  return response.json()
}

export class ApiError extends Error {
  constructor(
    message: string,
    public code?: string,
  ) {
    super(message)
    this.name = "ApiError"
  }
}

/**
 * Register a new user
 */
export async function register(username: string, email: string, password: string): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {   
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, email, password }),
  })

  return handleResponse<AuthResponse>(response)
}

/**
 * Login with email and password
 */
export async function login(email: string, password: string): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  })

  return handleResponse<AuthResponse>(response)
}

/**
 * Get current user information (requires valid token)
 */
export async function getMe(token: string) {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  })

  return handleResponse(response)
}

/**
 * Get token from localStorage
 */
export function getToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("authToken")
}

/**
 * Save token to localStorage
 */
export function saveToken(token: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("authToken", token)
  }
}

/**
 * Remove token from localStorage
 */
export function removeToken(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("authToken")
  }
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return getToken() !== null
}
