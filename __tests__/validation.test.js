import {
  cleanPhone,
  getAddressErrors,
  getEmailError,
  getNameError,
  isValidAddress,
  isValidOtp,
  isValidPhone,
} from '../src/utils/validation';

const ADDRESS = { type: 'Home', house: 'Flat 402', area: 'Sector 18', landmark: '', city: 'Noida', pincode: '201301' };

test('a phone number is 10 digits starting with 6 to 9', () => {
  expect(isValidPhone('9876543210')).toBe(true);
  expect(isValidPhone('6000000000')).toBe(true);
  expect(isValidPhone('5876543210')).toBe(false);
  expect(isValidPhone('987654321')).toBe(false);
  expect(isValidPhone('98765432101')).toBe(false);
});

test('cleanPhone removes +91, spaces and dashes', () => {
  expect(cleanPhone('+91 98765-43210')).toBe('9876543210');
});

test('an OTP is exactly 6 digits', () => {
  expect(isValidOtp('123456')).toBe(true);
  expect(isValidOtp('12345')).toBe(false);
  expect(isValidOtp('12345a')).toBe(false);
});

test('a name needs 2 to 50 letters and no numbers', () => {
  expect(getNameError('Priya Verma')).toBe('');
  expect(getNameError(' ')).toBe('Enter your full name');
  expect(getNameError('A')).toBe('Name must be 2 to 50 characters');
  expect(getNameError('Priya 2')).not.toBe('');
});

test('an email must look like name@domain.com', () => {
  expect(getEmailError('Aarav@Example.com ')).toBe('');
  expect(getEmailError('aarav@example')).toBe('Enter a valid email address');
});

test('an address needs a pincode that does not start with 0', () => {
  expect(isValidAddress(ADDRESS)).toBe(true);
  expect(getAddressErrors({ ...ADDRESS, pincode: '012345' }).pincode).not.toBe('');
  expect(isValidAddress({ ...ADDRESS, type: 'Office' })).toBe(false);
});
