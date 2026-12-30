import { checkOtp, requestOtp } from '../src/api/authApi';

jest.mock('../src/api/wait', () => ({ wait: () => Promise.resolve() }));

const READY_PHONE = '9876543210';
const LOGIN = { mode: 'login', name: '', email: '', phone: READY_PHONE };
const MINUTE = 60 * 1000;

let now = Date.UTC(2027, 0, 1);

beforeEach(() => {
  now += 10 * MINUTE;
  jest.spyOn(Date, 'now').mockImplementation(() => now);
});

test('the right OTP logs in the ready account with the shared user shape', async () => {
  await requestOtp(LOGIN);
  const user = await checkOtp({ phone: READY_PHONE, otp: '123456' });
  expect(user).toEqual({
    id: 'user-aarav',
    name: 'Aarav Sharma',
    phone: READY_PHONE,
    email: 'aarav@example.com',
    photo: null,
    method: 'phone',
  });
});

test('a wrong OTP is refused', async () => {
  await requestOtp(LOGIN);
  await expect(checkOtp({ phone: READY_PHONE, otp: '111111' })).rejects.toThrow('Wrong OTP');
});

test('after 5 wrong tries even the right OTP is refused', async () => {
  await requestOtp(LOGIN);
  for (let tryNumber = 0; tryNumber < 5; tryNumber += 1) {
    await expect(checkOtp({ phone: READY_PHONE, otp: '111111' })).rejects.toThrow();
  }
  await expect(checkOtp({ phone: READY_PHONE, otp: '123456' })).rejects.toThrow('Too many wrong tries');
});

test('an OTP expires after 5 minutes', async () => {
  await requestOtp(LOGIN);
  now += 5 * MINUTE;
  await expect(checkOtp({ phone: READY_PHONE, otp: '123456' })).rejects.toThrow('expired');
});

test('a new OTP cannot be asked for within 30 seconds', async () => {
  await requestOtp(LOGIN);
  now += 10 * 1000;
  await expect(requestOtp(LOGIN)).rejects.toThrow('Please wait 20 seconds');
});

test('a number without an account gets a friendly error', async () => {
  await expect(requestOtp({ ...LOGIN, phone: '9123456780' })).rejects.toMatchObject({
    message: 'No account found with this number',
    code: 'noAccount',
  });
});
