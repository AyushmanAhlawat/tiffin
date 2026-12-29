# Tiffin

Tiffin is a practice food-ordering app for Android, built with React Native, Expo, Expo Router and Redux Toolkit. It has no real backend: a pretend server inside the app handles login, registration and OTPs.

## Features

- Log in with a mobile number and a 6-digit OTP
- Register with full name, email and mobile number. The account is created only after the OTP is correct
- Clear field errors, a 30-second resend timer, OTP expiry after 5 minutes and a limit of 5 wrong tries
- Login is remembered after the app closes, and logout clears it
- Home with search, category chips and 12 dishes
- ADD turns into a − 1 + control (at most 10 of each dish), and a cart bar shows the item count and total
- Cart with line totals and a bill: item total, delivery fee, GST and amount to pay
- The cart is saved on the phone and restored when the app opens

## Run it

1. Install a current LTS version of Node.js, and install Expo Go on your Android phone.
2. In this folder, run `npm install` and then `npx expo start`.
3. Scan the QR code with Expo Go. The phone and computer must be on the same Wi-Fi.

## Test account

| What | Value |
|---|---|
| Ready account | Aarav Sharma, aarav@example.com, 9876543210 |
| OTP for every number | 123456 |
| Number that always fails to send | 9999999999 |

## Folder structure

```
src/
  app/          routes only (Expo Router); each file returns a screen
  components/   reusable parts such as ProductCard and QuantityStepper
  screens/      full pages: Login, Register, OTP, Home, Cart, Loading
  store/        Redux slices, selectors, the store and saved-data helpers
  api/          the pretend server (authApi.js)
  data/         the dishes
  utils/        small pure functions: validation, bill, price format
  theme.js      all colours, spacing and text sizes
```

## Business rules

- Delivery costs ₹30 and is free from an item total of ₹299. GST is 5% of the item total, rounded to the nearest rupee. These values live in `src/utils/bill.js`.
- Input rules live in `src/utils/validation.js`. The screens and the pretend server use the same functions.

## Dish photos

Each dish in `src/data/products.js` shows a coloured tile with an emoji. To use a photo, put the file in `assets/dishes/` and change that dish's `image` to `require('../../assets/dishes/your-photo.jpg')`. No other file needs to change.

## What a real product would need

- A real server that sends OTPs by SMS, checks them, and keeps the OTP and try limits on the server. Here the OTP is always `123456` and the limits live in app memory
- Session tokens from the server instead of a saved user object, with expiry and refresh
- Accounts stored in a server database, not on the phone. Here they are kept in secure storage on the phone, which only works for a few test accounts
- Dishes, prices and the bill calculated by the server, so the app cannot change them
- Real photos, Google login, addresses, payment, order tracking and order history
- Automated tests, crash reporting and a signed release build
