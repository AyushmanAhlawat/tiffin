export const MAX_QUANTITY = 10;
export const ADDRESS_TYPES = ['Home', 'Work', 'Other'];

const NAME_PATTERN = /^\p{L}[\p{L}\p{M} .'-]*$/u;
const EMAIL_PATTERN = /^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/;
const PHONE_PATTERN = /^[6-9][0-9]{9}$/;
const OTP_PATTERN = /^[0-9]{6}$/;
const USER_ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;
const CITY_PATTERN = /^\p{L}[\p{L}\p{M} ]*$/u;
const PINCODE_PATTERN = /^[1-9][0-9]{5}$/;
const ORDER_ID_PATTERN = /^TF-[A-Z0-9]{6}$/;

export function cleanText(text) {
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
  const name = cleanText(text);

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

export function isValidUserId(id) {
  return typeof id === 'string' && USER_ID_PATTERN.test(id);
}

export function isValidOrderId(id) {
  return typeof id === 'string' && ORDER_ID_PATTERN.test(id);
}

export function isValidQuantity(quantity) {
  return Number.isInteger(quantity) && quantity >= 1 && quantity <= MAX_QUANTITY;
}

export function getHouseError(text) {
  const house = cleanText(text);

  if (house.length === 0) return 'Enter your house or flat';
  if (house.length > 50) return 'House or flat must be up to 50 characters';
  return '';
}

export function getAreaError(text) {
  const area = cleanText(text);

  if (area.length === 0) return 'Enter your street or area';
  if (area.length < 3 || area.length > 100) return 'Street or area must be 3 to 100 characters';
  return '';
}

export function getLandmarkError(text) {
  return cleanText(text).length > 100 ? 'Landmark must be up to 100 characters' : '';
}

export function getCityError(text) {
  const city = cleanText(text);

  if (city.length === 0) return 'Enter your city';
  if (city.length < 2 || city.length > 50) return 'City must be 2 to 50 characters';
  if (!CITY_PATTERN.test(city)) return 'Use only letters and spaces';
  return '';
}

export function getPincodeError(text) {
  const pincode = cleanText(text);

  if (pincode.length === 0) return 'Enter your pincode';
  if (!PINCODE_PATTERN.test(pincode)) return 'Enter a valid 6-digit pincode that does not start with 0';
  return '';
}

export function cleanAddress(address) {
  return {
    type: address?.type,
    house: cleanText(address?.house),
    area: cleanText(address?.area),
    landmark: cleanText(address?.landmark),
    city: cleanText(address?.city),
    pincode: cleanText(address?.pincode),
  };
}

export function getAddressErrors(address) {
  return {
    house: getHouseError(address.house),
    area: getAreaError(address.area),
    landmark: getLandmarkError(address.landmark),
    city: getCityError(address.city),
    pincode: getPincodeError(address.pincode),
  };
}

export function isValidAddress(address) {
  const errors = getAddressErrors(address);
  return ADDRESS_TYPES.includes(address.type) && Object.values(errors).every((error) => error === '');
}
