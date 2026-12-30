# Tiffin: project rules

Tiffin is an Android food-ordering app built with React Native, Expo and Redux. It is a skill assessment from my new team. I must be able to explain every line of it, so simple code matters more than clever code.

These rules win over `AGENTS.md` when they disagree. Still follow `AGENTS.md` for checking Expo docs, commands and package versions.

## How we work

1. Work on one step at a time, in the order given in the prompt.
2. Before coding a step, tell me in a few lines: its purpose, the fields going in and out, and the files you will create or change.
3. Build only that step, then check that it runs.
4. After the step, stop and give me:
   - what changed, file by file
   - how to test it: what to tap and what I should see
   - how to explain it: the data flow in simple words, plus one question my team may ask, with its answer
5. Wait for me to say "next".
6. If something is unclear or a choice changes the design, ask me first.
7. If you find a bug in earlier code, tell me the cause before fixing it.
8. Do not commit, push or create branches unless I ask.

Explanations go in the chat, never in the code. Use simple English. I know Java well and I am new to JavaScript and React Native.

## Code rules

- JavaScript only. No TypeScript.
- No comments in any code file, including file-path headers and TODOs. Remove existing ones when you touch a file.
- No extra code: no unused imports, props, styles, functions or files, and no "for the future" options.
- No `console.log` or test-only code left behind.
- Function components and hooks only.
- One component per file. Each file has the same order: imports, component, styles.
- Clear full names such as `itemCount`. No short names such as `cnt`.
- Small functions that do one thing. If I could not explain it in two sentences, make it simpler.
- Prefer plain `if`, `map`, `filter` and `reduce`. No custom hooks, `useMemo`, `useCallback` or `React.memo` unless you show me a real problem they solve.
- Create a shared component only when it is used in two places, or when a screen becomes hard to read.
- Match the style of the existing files.

## Libraries

Allowed:

| Need | Use |
|---|---|
| Styling | React Native `StyleSheet` only |
| Navigation | `expo-router` and the packages it requires |
| State | `@reduxjs/toolkit`, `react-redux` |
| Saved login | `expo-secure-store` |
| Saved cart | `@react-native-async-storage/async-storage` |
| Images, lists, animation | Built-in React Native `Image`, `FlatList`, `Animated` |
| Font | Poppins files in `assets/fonts`, loaded with `expo-font` |
| Icons | `@expo/vector-icons` (Ionicons), because it works in Expo Go |

- No UI kits, styling libraries, form libraries, other icon packs, animation libraries, date libraries or `redux-persist`.
- Do not add any other library without asking. Tell me why the built-in option is not enough.
- Install at the version this Expo SDK expects.

## Structure

```
src/
  app/          routes only
  components/   reusable parts
  screens/      full pages, used by the routes
  store/        Redux slices, selectors and store
  api/          pretend server
  data/         dishes
  utils/        small pure functions
  theme.js      all colours, spacing and text sizes
```

- Route files stay tiny: import a screen and return it.
- Every colour, space and text size comes from `theme.js`. The only exception is the Google button, because Google fixes its colours.

## Redux

- Use Redux only for data that several screens need. Use `useState` for data one screen needs.
- Each slice owns its own data. Async work goes in `createAsyncThunk`, never in a reducer.
- Never add two cases for the same action.
- Store the smallest data possible. Counts and totals are calculated by selectors, never stored.
- The cart is `{ quantities: { [productId]: number } }`. Remove an id when its quantity reaches 0.
- Phone and Google login save the same user shape: `{ id, name, phone, email, photo, method }`.

## Security

- No passwords, keys, tokens or client secrets in the code or in Git.
- Never print the OTP, session or user details.
- Login data is saved only with `expo-secure-store`.
- Check all input before using it: phone is 10 digits starting with 6 to 9, OTP is 6 digits.
- Block repeated taps while a request is running.
- Show friendly error messages, never raw errors.
- Screens after login cannot be reached without logging in.
- Clear login and cart data on logout.
- Tell me when something is only safe because this is a practice app without a real server.

## Design

- Android first. Clean, modern food-app layout with large photos, clear prices and an easy cart.
- Use our own name, logo, colours and text. Do not copy Zomato's name, logo, brand red, images, icons or wording.
- Touch areas are at least 48 high, text is easy to read, and text contrast is strong.
- Use safe-area insets so nothing hides behind the status bar or the navigation bar.
- The keyboard must never cover the active input or its button.
- Every screen handles its loading, empty and error states where they can happen.
- Give buttons and inputs accessibility labels.
- Motion is small and quick.

## Colours

All colours live in `src/theme.js` and are named by their job. No other file may contain a colour. Only food photos and the Google logo keep their own colours. Aim for about 65% cream and light, 25% olive and 10% tomato.

| Colour | Hex | Name in `theme.js` | Job |
|---|---|---|---|
| Cream | #F5F0E8 | `background` | Every page background |
| Olive | #526747 | `primary` | Main buttons, active navigation, icons |
| Tomato | #D95D39 | `accent` | Prices, offers, badges |
| Charcoal | #292820 | `text` | Headings and main text |
| White | #FFFFFF | `card`, `onPrimary` | Cards, inputs, button text |
| Sage | #E8E9DC | `subtle`, `border` | Subtle sections, input borders |
| Muted grey | #77776C | `textLight` | Secondary text, inactive icons |

Readability:
- Tomato text is always bold and at least 19 in size.
- Small muted grey text is used only on white. On cream or sage, small text is charcoal.
- Errors use charcoal text with a tomato icon and border.
- Veg is an olive mark with a dot. Non-veg is a tomato mark with a triangle, so colour is not the only sign.

## Before you say a step is done

1. The app starts without red errors or yellow warnings from our code.
2. The step works on Android. If you could not test on Android, say so clearly.
3. Earlier steps still work.
4. There are no comments, logs, unused code or unapproved libraries.
