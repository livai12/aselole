/**
 * Form validation utilities for the Library Catalog
 */

export interface ValidationError {
  field: string
  message: string
}

export interface ValidationResult {
  isValid: boolean
  errors: ValidationError[]
}

// Email validation regex pattern
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Validate email format
 */
export function validateEmail(email: string): string | null {
  if (!email.trim()) {
    return "Email is required"
  }
  if (!EMAIL_REGEX.test(email)) {
    return "Please enter a valid email address"
  }
  return null
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): string | null {
  if (!password) {
    return "Password is required"
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters long"
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter"
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number"
  }
  return null
}

/**
 * Validate login form data
 */
export function validateLoginForm(email: string, password: string): ValidationResult {
  const errors: ValidationError[] = []

  const emailError = validateEmail(email)
  if (emailError) {
    errors.push({ field: "email", message: emailError })
  }

  if (!password) {
    errors.push({ field: "password", message: "Password is required" })
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

/**
 * Validate registration form data
 */
export function validateRegisterForm(
  fullName: string,
  email: string,
  password: string,
  confirmPassword: string,
  termsAccepted: boolean,
): ValidationResult {
  const errors: ValidationError[] = []

  if (!fullName.trim()) {
    errors.push({ field: "fullName", message: "Full name is required" })
  } else if (fullName.trim().length < 2) {
    errors.push({ field: "fullName", message: "Full name must be at least 2 characters" })
  }

  const emailError = validateEmail(email)
  if (emailError) {
    errors.push({ field: "email", message: emailError })
  }

  const passwordError = validatePassword(password)
  if (passwordError) {
    errors.push({ field: "password", message: passwordError })
  }

  if (password !== confirmPassword) {
    errors.push({ field: "confirmPassword", message: "Passwords do not match" })
  }

  if (!termsAccepted) {
    errors.push({ field: "terms", message: "You must accept the terms and conditions" })
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

/**
 * Get error message for a specific field
 */
export function getFieldError(errors: ValidationError[], field: string): string | null {
  const error = errors.find((e) => e.field === field)
  return error?.message || null
}
