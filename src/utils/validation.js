export const MAX_QUANTITY = 10;

const NAME_PATTERN = /^\p{L}[\p{L}\p{M} .'-]*$/u;
const EMAIL_PATTERN = /^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/;
const PHONE_PATTERN = /^[6-9][0-9]{9}$/;
const OTP_PATTERN = /^[0-9]{6}$/;

export function cleanName(text) {
  return typeof text === 'string' ? text.trim() : '';
}

export function cleanEmail(text) {
  return typeof text === 'string' ? text.trim().toLowerCase() : '';
}

export function cleanPhone(text) {
  const compact = text.replace(/[\s-]/g, '');
  const withoutCode = compact.startsWith('+91') ? compact.slice(3) : compact;
  return withoutCode.replace(/[^0-9]/g, '');
}

export function getNameError(text) {
  const name = cleanName(text);

  if (name.length === 0) return 'Enter your full name';
  if (name.length < 2 || name.length > 50) return 'Name must be 2 to 50 characters';
  if (!NAME_PATTERN.test(name)) return 'Use only letters, spaces, dots, apostrophes and hyphens';
  return '';
}

export function getEmailError(text) {
  const email = cleanEmail(text);

  if (email.length === 0) return 'Enter your email address';
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) return 'Enter a valid email address';
  return '';
}

export function isValidPhone(phone) {
  return typeof phone === 'string' && PHONE_PATTERN.test(phone);
}

export function getPhoneError(phone) {
  return isValidPhone(phone) ? '' : 'Enter a valid 10-digit mobile number';
}

export function isValidOtp(otp) {
  return typeof otp === 'string' && OTP_PATTERN.test(otp);
}

export function isValidQuantity(quantity) {
  return Number.isInteger(quantity) && quantity >= 1 && quantity <= MAX_QUANTITY;
}
