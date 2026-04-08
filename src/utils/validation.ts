// Email validation
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Phone validation
export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^(\+?\d{1,3}[-.\s]?)?\d{10}$/
  return phoneRegex.test(phone.replace(/\D/g, ''))
}

// Form validation
export interface FormErrors {
  [key: string]: string
}

export const validateContactForm = (data: {
  name: string
  email: string
  phone: string
  message: string
}): FormErrors => {
  const errors: FormErrors = {}

  if (!data.name.trim()) {
    errors.name = 'Name is required'
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required'
  } else if (!validateEmail(data.email)) {
    errors.email = 'Please enter a valid email'
  }

  if (!data.phone.trim()) {
    errors.phone = 'Phone is required'
  } else if (!validatePhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number'
  }

  if (!data.message.trim()) {
    errors.message = 'Message is required'
  } else if (data.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters'
  }

  return errors
}

export const validateAppointmentForm = (data: {
  name: string
  email: string
  phone: string
  date: string
  time: string
  subject: string
}): FormErrors => {
  const errors: FormErrors = {}

  if (!data.name.trim()) {
    errors.name = 'Name is required'
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required'
  } else if (!validateEmail(data.email)) {
    errors.email = 'Please enter a valid email'
  }

  if (!data.phone.trim()) {
    errors.phone = 'Phone is required'
  }

  if (!data.date) {
    errors.date = 'Date is required'
  }

  if (!data.time) {
    errors.time = 'Time is required'
  }

  if (!data.subject.trim()) {
    errors.subject = 'Subject is required'
  }

  return errors
}
