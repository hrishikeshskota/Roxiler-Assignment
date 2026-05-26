export function validateName(name) {
  const len = name.trim().length;
  if (len < 20 || len > 60) {
    return 'Name must be between 20 and 60 characters';
  }
  return '';
}

export function validateEmail(email) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Enter a valid email address';
  }
  return '';
}

export function validateAddress(address) {
  if (address.trim().length > 400) {
    return 'Address cannot exceed 400 characters';
  }
  if (!address.trim()) {
    return 'Address is required';
  }
  return '';
}

export function validatePassword(password) {
  if (password.length < 8 || password.length > 16) {
    return 'Password must be 8-16 characters';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password needs at least one uppercase letter';
  }
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
    return 'Password needs at least one special character';
  }
  return '';
}
