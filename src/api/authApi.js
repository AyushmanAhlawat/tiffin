import * as SecureStore from 'expo-secure-store';
import {
  cleanEmail,
  cleanText,
  getEmailError,
  getNameError,
  getPhoneError,
  isValidOtp,
  isValidPhone,
  isValidUserId,
} from '../utils/validation';

const ACCOUNTS_KEY = 'tiffin.accounts';
const READY_ACCOUNT = { id: 'user-aarav', name: 'Aarav Sharma', email: 'aarav@example.com', phone: '9876543210' };
const CORRECT_OTP = '123456';
const FAILING_PHONE = '9999999999';
const WAIT_MS = 1000;
const OTP_LIFETIME_MS = 5 * 60 * 1000;
const RESEND_WAIT_MS = 30 * 1000;
const MAX_WRONG_TRIES = 5;
const TOO_MANY_TRIES = 'Too many wrong tries. Please request a new OTP.';

const otpRecords = {};

function wait() {
  return new Promise((resolve) => setTimeout(resolve, WAIT_MS));
}

function apiError(message, field = null, code = null) {
  const error = new Error(message);
  error.isFriendly = true;
  error.field = field;
  error.code = code;
  return error;
}

function isValidAccount(account) {
  return (
    isValidUserId(account?.id) &&
    getNameError(account.name) === '' &&
    getEmailError(account.email) === '' &&
    isValidPhone(account.phone)
  );
}

function toUser(account) {
  return { id: account.id, name: account.name, phone: account.phone, email: account.email, photo: null, method: 'phone' };
}

async function readSavedAccounts() {
  try {
    const saved = JSON.parse(await SecureStore.getItemAsync(ACCOUNTS_KEY));
    return Array.isArray(saved) ? saved.filter(isValidAccount) : [];
  } catch {
    return [];
  }
}

async function getAccounts() {
  const saved = await readSavedAccounts();
  const hasReadyAccount = saved.some((account) => account.id === READY_ACCOUNT.id);
  return hasReadyAccount ? saved : [READY_ACCOUNT, ...saved];
}

async function saveAccount(account) {
  const otherAccounts = (await getAccounts()).filter((item) => item.id !== account.id);
  await SecureStore.setItemAsync(ACCOUNTS_KEY, JSON.stringify([...otherAccounts, account]));
}

function isTaken(accounts, field, value, ownerId = null) {
  return accounts.some((account) => account.id !== ownerId && account[field] === value);
}

function findAccountById(accounts, userId) {
  const account = accounts.find((item) => item.id === userId);
  if (!account) throw apiError('Your account was not found. Please log out and log in again.');
  return account;
}

function checkProfile(accounts, { id, name, email, phone }) {
  findAccountById(accounts, id);

  const nameError = getNameError(name);
  if (nameError) throw apiError(nameError, 'name');

  const emailError = getEmailError(email);
  if (emailError) throw apiError(emailError, 'email');

  const phoneError = getPhoneError(phone);
  if (phoneError) throw apiError(phoneError, 'phone');

  if (isTaken(accounts, 'email', cleanEmail(email), id)) {
    throw apiError('This email is used by another account', 'email', 'taken');
  }
  if (isTaken(accounts, 'phone', phone, id)) {
    throw apiError('This number is used by another account', 'phone', 'taken');
  }
  return { id, name: cleanText(name), email: cleanEmail(email), phone };
}

async function saveProfileChange(details) {
  const account = checkProfile(await getAccounts(), details);
  await saveAccount(account);
  return account;
}

async function checkDetails({ mode, id, name, email, phone }) {
  const accounts = await getAccounts();

  if (mode === 'login') {
    if (!accounts.some((account) => account.phone === phone)) {
      throw apiError('No account found with this number', 'phone', 'noAccount');
    }
    return { mode, phone };
  }

  if (mode === 'changePhone') {
    return { mode, ...checkProfile(accounts, { id, name, email, phone }) };
  }

  if (mode !== 'register') throw new Error('Unknown mode');

  const nameError = getNameError(name);
  if (nameError) throw apiError(nameError, 'name');

  const emailError = getEmailError(email);
  if (emailError) throw apiError(emailError, 'email');

  if (isTaken(accounts, 'phone', phone)) {
    throw apiError('This number is already registered', 'phone', 'taken');
  }
  if (isTaken(accounts, 'email', cleanEmail(email))) {
    throw apiError('This email is already registered', 'email', 'taken');
  }
  return { mode, name: cleanText(name), email: cleanEmail(email), phone };
}

function checkResendWait(phone) {
  const record = otpRecords[phone];
  if (!record) return;

  const secondsLeft = Math.ceil((record.sentAt + RESEND_WAIT_MS - Date.now()) / 1000);
  if (secondsLeft > 0) {
    throw apiError(`Please wait ${secondsLeft} seconds before asking for a new OTP.`);
  }
}

async function createAccount({ name, email, phone }) {
  const accounts = await getAccounts();
  if (isTaken(accounts, 'phone', phone) || isTaken(accounts, 'email', email)) {
    throw apiError('This number or email is already registered');
  }

  const account = { id: `user-${Date.now()}`, name, email, phone };
  await saveAccount(account);
  return account;
}

async function findAccount(phone) {
  const accounts = await getAccounts();
  const account = accounts.find((item) => item.phone === phone);
  if (!account) throw apiError('No account found with this number', 'phone', 'noAccount');
  return account;
}

async function takeOtpRecord({ phone, otp, modes }) {
  await wait();

  if (!isValidOtp(otp)) throw apiError('Enter the 6-digit OTP', 'otp');

  const record = otpRecords[phone];
  if (!record || !modes.includes(record.details.mode) || Date.now() - record.sentAt >= OTP_LIFETIME_MS) {
    throw apiError('This OTP has expired. Please request a new one.', 'otp');
  }
  if (record.wrongTries >= MAX_WRONG_TRIES) throw apiError(TOO_MANY_TRIES, 'otp');

  if (otp !== CORRECT_OTP) {
    record.wrongTries += 1;
    const message = record.wrongTries >= MAX_WRONG_TRIES ? TOO_MANY_TRIES : 'Wrong OTP. Please check and try again.';
    throw apiError(message, 'otp');
  }

  delete otpRecords[phone];
  return record.details;
}

export async function requestOtp(details) {
  await wait();

  const phoneError = getPhoneError(details.phone);
  if (phoneError) throw apiError(phoneError, 'phone');
  if (details.phone === FAILING_PHONE) throw apiError('Could not send the OTP. Please try again.');

  const checkedDetails = await checkDetails(details);
  checkResendWait(details.phone);

  otpRecords[details.phone] = { details: checkedDetails, sentAt: Date.now(), wrongTries: 0 };
}

export async function checkOtp({ phone, otp }) {
  const details = await takeOtpRecord({ phone, otp, modes: ['login', 'register'] });
  const account = details.mode === 'register' ? await createAccount(details) : await findAccount(phone);
  return toUser(account);
}

export async function checkPhoneChangeOtp({ phone, otp }) {
  const details = await takeOtpRecord({ phone, otp, modes: ['changePhone'] });
  return toUser(await saveProfileChange(details));
}

export async function updateProfile({ id, name, email }) {
  await wait();

  const account = findAccountById(await getAccounts(), id);
  return toUser(await saveProfileChange({ id, name, email, phone: account.phone }));
}
