# Tiffin

Tiffin is a practice food-ordering app for Android, built with React Native, Expo, Expo Router and Redux Toolkit. It has no real backend: a pretend server inside the app handles login, registration, OTPs and orders.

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
- Profile has an olive banner with your initials, name, mobile number, email and Edit profile, then Your orders, Delivery address, Favorites, Photo credits, Terms of Service, Privacy Policy and Log out (with a confirmation)
- Edit profile: name and email save straight away. A new mobile number gets an OTP first, and nothing changes until the OTP is correct. An email or number used by another account shows an error under its field. Going back with unsaved changes asks "Discard changes?"
- Delivery address: one address per account (Home, Work or Other) that you can add, edit and remove. The Home hero shows "Delivering to" with the type, area and city, or "Add delivery address"
- Photo credits lists every photo with its photographer, source, licence link and changes
- Terms of Service and Privacy Policy pages explain that this is a practice app and what it stores
- The cart holds dishes from one restaurant at a time. Adding a dish from another restaurant asks whether to replace the cart
- Cart with the restaurant name, line totals and a bill: item total, offer discount, delivery fee, GST and amount to pay
- The cart and favorites are saved on the phone and restored when the app opens
- A "Go to checkout" button with the amount to pay stays at the bottom of the cart
- Checkout shows the delivery address with Change (or "Add delivery address"), the restaurant, dishes and quantities, the full bill and Cash on delivery, the only payment method. "Place order" stays off until there is an address and shows a spinner while the order is placed
- After an order, the Order placed page shows a tick, the order id, the restaurant and the amount to pay in cash, with View order and Back to Home. Back goes to Home, never to Checkout
- Your orders lists orders newest first with the restaurant, date and time, items, amount and status. Tapping one shows all dishes, the bill, area and city, payment method and order id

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
  app/          routes only (Expo Router); (tabs) holds the five bottom-navigation pages
  components/   reusable parts such as RestaurantCard, ProductCard, FoodMenu and QuantityStepper
  screens/      full pages: Login, Register, OTP, Home, Search, Orders, Favorites, Profile,
                Edit profile, Verify phone, Address, Restaurant, Cart, Checkout, Order placed,
                Order details, Terms, Privacy, Photo credits, Loading
  store/        Redux slices (auth, cart, favorites, filters, profile, address, orders), selectors, the store
                and saved-data helpers
  api/          the pretend server (authApi.js for login, orderApi.js for orders)
  data/         the restaurants, their dishes, the 16 foods of the food menu and the photo credits
  utils/        small pure functions: validation, bill and offer, cart rules, order helpers, food menu,
                price and date format, errors
  theme.js      all colours, fonts, spacing, sizes, corners and the shadow
assets/fonts/   Poppins (SIL Open Font License, see OFL.txt)
assets/food/    food photos and CREDITS.md
```

## Business rules

- Delivery costs ₹30 and is free from an item total of ₹299. These values live in `src/utils/bill.js`.
- New Year offer: 40% off, up to ₹100, on item totals of ₹199 or more, until 15 January 2027. After that day the label, badge and discount disappear by themselves. Free delivery still depends on the item total before the discount. GST is 5% of the item total after the discount, rounded to the nearest rupee. The offer values live next to the bill rules in `src/utils/bill.js`.

| Item total | Discount | Delivery | GST | To pay |
|---|---|---|---|---|
| ₹149 | ₹0 | ₹30 | ₹7 | ₹186 |
| ₹199 | ₹80 | ₹30 | ₹6 | ₹155 |
| ₹298 | ₹100 | ₹30 | ₹10 | ₹238 |
| ₹299 | ₹100 | FREE | ₹10 | ₹209 |

- Input rules live in `src/utils/validation.js`. The screens and the pretend server use the same functions.
- The cart is stored as `{ quantities: { [dishId]: number } }`. Its restaurant is worked out from the first dish, because every dish has a `restaurantId`. The reducer refuses a dish from another restaurant, and Replace empties the cart and adds the new dish in one action. These rules live in `src/utils/cart.js` and `src/store/cartSlice.js`.
- A saved cart is checked when the app opens: unknown dishes and wrong quantities are dropped, and if it mixes restaurants only the first restaurant's dishes are kept.
- Favorites are stored as `{ ids }` and saved like the cart. Unknown or repeated ids in saved data are dropped.
- The Veg switch (`filters.vegOnly`) is shared by Home and Search. It shows only pure veg restaurants, only veg dishes, and only foods that have a veg dish. Logout turns it off.
- Profile editing uses its own `profile` slice (`{ status, pending, error }`), so `auth.status` stays `loggedIn` the whole time. A phone change is saved only by the pretend server after the OTP sent to the new number is correct. The pretend server also saves changes to the ready account, so logging in again shows the new details.
- Address rules: all text is trimmed. House or flat 1 to 50 characters, street or area 3 to 100, landmark up to 100 (optional), city 2 to 50 letters and spaces, pincode 6 digits not starting with 0. The address is stored as `{ address }` (null when there is none) and saved in secure storage under `tiffin.address.<userId>`. Logout clears it from the screen but keeps it saved for the same account. Damaged saved data is ignored.
- Orders use their own `orders` slice (`{ list, status, error }`). `placeOrder` sends the user id, dish ids with quantities, the address, the payment method (`cod`), the amount the user saw and a request id to `src/api/orderApi.js`.
- The pretend order server waits one second and checks everything again: the cart is not empty, every dish exists, all dishes are from one restaurant, each quantity is 1 to 10, the address is valid and the payment is cash on delivery. It works out the bill itself with `getBill`. If its amount differs from the amount the user saw (for example because the offer just ended), it refuses the order and the app shows "The total has changed. Please check it again." with the new bill. The same request id always returns the same order, so a retry never makes a second one.
- An order is a copy: id (such as `TF-7K3Q9P`), user id, time, restaurant name, dish names, prices, quantities, the full bill, payment method, status "Order placed", and only the address type, area and city. Later changes to dishes, prices, the offer or the address do not change it.
- Orders are saved in AsyncStorage under `tiffin.orders.<userId>`, newest first, at most 50. The cart is emptied only after the order is saved. If anything fails, the cart stays and a clear error shows. Logout clears orders from the screen but keeps them saved for that account. Damaged saved orders are dropped and the good ones kept.
- Each dish that belongs to the food menu has a `foodId`, and other dishes have `foodId: null`. Every food has at least one dish.

## Design

All colours live in `src/theme.js` and are named by their job, such as `background`, `primary`, `accent` and `text`. To change the look, edit only that file. The colour table and the readability rules are in `CLAUDE.md`.

Icons come from `@expo/vector-icons` (Ionicons). Expo now recommends `@react-native-vector-icons`, but that package needs its own app build and does not run in Expo Go.

## Photos

Food photos live in `assets/food/` (under about 200 KB each). Dishes and restaurants without a matching photo show a sage tile with an emoji. To use a photo, put the file in `assets/food/` and change that item's `image` in `src/data/` to `require('../../assets/food/your-photo.jpg')`.

Every photo is credited in `assets/food/CREDITS.md` and in `src/data/photoCredits.js`, which the Photo credits page shows. When you add or change a photo, update both.

## What a real product would need

- A real server that sends OTPs by SMS, checks them, and keeps the OTP and try limits on the server. Here the OTP is always `123456` and the limits live in app memory
- Session tokens from the server instead of a saved user object, with expiry and refresh
- Accounts stored in a server database, not on the phone. Here they are kept in secure storage on the phone, which only works for a few test accounts
- Restaurants, dishes, prices and the bill calculated by the server, so the app cannot change them. The one-restaurant cart rule must also be checked by the server
- Google login, a real location, online payment and order tracking
- Orders stored and numbered by the server. Here the pretend server keeps request ids only in memory, and order ids are random, so a clash is very unlikely but not impossible
- Profile changes checked by the server for the logged-in session. Here the app sends the account id, which only works because there is no real server
- Addresses stored on the server
- Offers decided by the server, because the phone's clock can be changed
- Automated tests, crash reporting and a signed release build
