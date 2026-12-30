# Tiffin

Tiffin is a practice food-ordering app for Android, built with React Native, Expo, Expo Router and Redux Toolkit. It has no real backend: a pretend server inside the app handles login, registration, OTPs and orders.

## Screenshots

| Login | Home | Restaurant |
|---|---|---|
| ![Login](docs/screenshots/login.jpg) | ![Home](docs/screenshots/home.jpg) | ![Restaurant](docs/screenshots/restaurant.jpg) |

| Cart | Checkout | Order placed |
|---|---|---|
| ![Cart](docs/screenshots/cart.jpg) | ![Checkout](docs/screenshots/checkout.jpg) | ![Order placed](docs/screenshots/placed.jpg) |

## Features

- Log in with a mobile number and a 6-digit OTP
- Register with full name, email and mobile number. The account is created only after the OTP is correct
- Clear field errors, a 30-second resend timer, OTP expiry after 5 minutes and a limit of 5 wrong tries
- Login is remembered after the app closes, and logout clears it
- A cafe-style design with the Poppins font, one colour palette and bottom navigation: Home, Search, Orders, Favorites and Profile
- Home has a hero with the current offer, a search pill, a Veg switch, a "What are you craving?" food menu that slides sideways, and the restaurants near you
- Search finds dishes and restaurants, with food chips, the Veg switch and Popular Right Now
- Each restaurant has its own page with 10 dishes, grouped by category
- The add button turns into a − 1 + control (at most 10 of each dish), and a cart bar shows the item count and total
- Favorites: tap the heart on any dish. Favorites are kept after reopening the app and removed on logout
- The cart holds dishes from one restaurant at a time. Adding a dish from another restaurant asks whether to replace the cart
- Cart with the restaurant name, line totals and a bill: item total, offer discount, delivery fee, GST and amount to pay
- Checkout with the delivery address, the dishes, the full bill and Cash on delivery, the only payment method
- Order placed page, Your orders (newest first) and Order details
- Profile with Edit profile (a new mobile number needs an OTP first), Delivery address, Terms of Service, Privacy Policy and Log out
- Google login shows "Google login is coming soon". It is the only button that is not finished

## Run it

1. Install a current LTS version of Node.js, and install Expo Go on your Android phone.
2. In this folder, run `npm install` and then `npx expo start`.
3. Scan the QR code with Expo Go. The phone and computer must be on the same Wi-Fi.

## Test it

Run `npm test`. It runs 31 short Jest tests (with the `jest-expo` preset) in `__tests__/`:

| File | What it checks |
|---|---|
| `validation.test.js` | Phone, OTP, name, email and address rules |
| `bill.test.js` | The bill table below, and the last day of the offer |
| `cart.test.js` | Add, remove, the limit of 10, the one-restaurant rule and Replace |
| `otp.test.js` | Right and wrong OTP, 5 wrong tries, 5-minute expiry, 30-second resend wait, unknown number |
| `orders.test.js` | The server's own bill, a changed total, the same request id, two restaurants, and that placing an order leaves the cart for Checkout to empty |
| `photos.test.js` | No veg dish or pure veg restaurant shows a non-veg photo, and every food, restaurant and dish has a photo |

The tests call plain functions and reducers, so they need no phone. The one-second wait of the pretend server is replaced with an instant one in the tests.

## Test account

| What | Value |
|---|---|
| Ready account | Aarav Sharma, aarav@example.com, 9876543210 |
| OTP for every number | 123456 |
| Number that always fails to send | 9999999999 |

## Folder structure

```
src/
  app/          routes only (Expo Router); (tabs) holds the five bottom-navigation pages
  components/   reusable parts such as RestaurantCard, ProductCard, FoodMenu and QuantityStepper
  screens/      full pages, used by the routes
  store/        Redux slices (auth, cart, favorites, filters, profile, address, orders), selectors,
                the store and saved-data helpers (storage.js)
  api/          the pretend server: authApi.js for login, orderApi.js for orders, wait.js for its delay
  data/         the restaurants, their dishes, and the 16 foods of the food menu
  utils/        small pure functions: validation, bill and offer, cart rules, order helpers, food menu,
                price and date format, errors
  theme.js      all colours, fonts, spacing, sizes, corners, the shadow and the card style
__tests__/      Jest tests
assets/         app icon, adaptive icon, splash image, Google logo, leaf drawings, fonts/ (Poppins, and
                Caveat for the Login title) and food/ photos
docs/           README screenshots
```

## Main decisions

- **Expo Router** gives one file per screen. Route files only return a screen from `src/screens`. `AppNavigator.js` uses `Stack.Protected`, so screens after login cannot be opened without logging in, and Login cannot be opened while logged in.
- **Redux Toolkit** holds only data that several screens need: login, cart, favorites, the Veg switch, profile editing, address and orders. Form text stays in `useState`. Async work (OTP, saving, orders) is in `createAsyncThunk`, never in a reducer.
- **The smallest data is stored.** The cart is `{ quantities: { [productId]: number } }`. Counts, line totals, the restaurant of the cart and the bill are worked out by selectors in `src/store/cartSelectors.js`.
- **Saved data**: login and addresses go to `expo-secure-store` (encrypted). Cart, favorites and orders go to AsyncStorage. `src/store/index.js` saves the cart and favorites whenever they change, so no `redux-persist` is needed. Everything read back is checked, and damaged data is dropped.
- **The pretend server checks everything again**, as a real one would: the phone, OTP, the cart, the address and the bill. Screens and server share the rules in `src/utils/validation.js` and `src/utils/bill.js`.
- **Orders cannot be placed twice.** Checkout makes one request id. The server returns the same order for the same id, so a double tap or a retry makes no second order. If the server's total differs from what the user saw, it refuses the order and the new bill is shown.
- **Styling** uses `StyleSheet` and `src/theme.js` only. Icons are Ionicons from `@expo/vector-icons`, because it works in Expo Go.

## Business rules

- Delivery costs ₹30 and is free from an item total of ₹299.
- New Year offer: 40% off, up to ₹100, on item totals of ₹199 or more, until the end of 15 January 2027. After that the label, badge and discount disappear by themselves. Free delivery depends on the item total before the discount. GST is 5% of the item total after the discount, rounded to the nearest rupee. All of this lives in `src/utils/bill.js`.

| Item total | Discount | Delivery | GST | To pay |
|---|---|---|---|---|
| ₹149 | ₹0 | ₹30 | ₹7 | ₹186 |
| ₹199 | ₹80 | ₹30 | ₹6 | ₹155 |
| ₹298 | ₹100 | ₹30 | ₹10 | ₹238 |
| ₹299 | ₹100 | FREE | ₹10 | ₹209 |

- Input rules: the phone is 10 digits starting with 6 to 9, the OTP is 6 digits, the name is 2 to 50 characters (letters, spaces, dots, apostrophes and hyphens), and the pincode is 6 digits not starting with 0.
- The cart's restaurant is worked out from its first dish. The reducer refuses a dish from another restaurant, and Replace empties the cart and adds the new dish in one action.
- The Veg switch is shared by Home and Search. It shows only pure veg restaurants, veg dishes, and foods that have a veg dish. Logout turns it off.
- An order is a copy: id (such as `TF-7K3Q9P`), time, restaurant name, dish names, prices, quantities, the bill, payment method, status, and only the address type, area and city. Later changes to dishes or the address do not change it. At most 50 orders are kept for each account.
- The order is saved first. Checkout then opens Order placed and empties the cart when the Checkout page closes, so the page never shows "Your cart is empty" while it slides away. If saving fails, the cart stays.
- Restaurant ids never change, so a saved cart still works after a restaurant is renamed. Old orders keep the restaurant name they were placed with.
- Logout clears the login, cart and favorites. Accounts, addresses and orders stay saved for each account on the phone.

## What is pretend

- There is no server. `src/api/` runs inside the app and waits one second to feel like a network call.
- The OTP is always `123456`, and no SMS is sent. OTP records and try limits live only in app memory.
- Accounts are saved on the phone in secure storage.
- Restaurants, dishes, prices and offers are made up. No food is cooked or delivered and no money is taken.
- Google login is not built.

## Design

All colours live in `src/theme.js` and are named by their job. To change the look, edit only that file. The colour table and the readability rules are in `CLAUDE.md`. The app icon, Android adaptive icon and splash screen use the Ionicons leaf of the Tiffin logo in olive and cream. The splash screen shows only in a real build, not in Expo Go.

## Photos

Food photos live in `assets/food/`. The heroes, the leaf drawings and most food photos were created with ChatGPT (OpenAI). The restaurant photo and three burrito photos were created with Gemini (Google). Momos, sushi and tiramisu are CC0 (public domain) photos. Every dish has a photo: a dish with no photo of its own uses another photo from the same restaurant, and a veg dish or a pure veg restaurant never shows a non-veg photo. `photos.test.js` checks both rules. Every picture is listed in `assets/food/CREDITS.md`; update it when you add or change one.

All 10 restaurants share one photo for now. The food photos are small (about 500 to 600 pixels wide), so they look soft on the wide dish cards.

## What a real product would need

- A real server that sends OTPs by SMS, checks them, and keeps the OTP and try limits on the server
- Session tokens from the server instead of a saved user object, with expiry and refresh
- Accounts, addresses and orders stored in a server database, not on the phone
- Restaurants, dishes, prices, offers and the bill decided by the server, because the app and the phone's clock can be changed. The one-restaurant rule must also be checked there
- Profile changes checked against the logged-in session. Here the app sends the account id, which is only safe because there is no real server
- Order ids made by the server, so they can never clash
- Google login, a real location, online payment and live order tracking
- More tests (screens and full flows), crash reporting, analytics and a signed release build
