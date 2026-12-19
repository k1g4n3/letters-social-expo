# Letters Social Mini — Expo / React Native

This is the React Native Expo conversion of the original React + Vite project.

## Run the project

1. Install Node.js (LTS) if it is not already installed.
2. Open a terminal in this folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start Expo:

   ```bash
   npx expo start
   ```

5. Install **Expo Go** on your phone and scan the QR code, or press `a` to open an Android emulator.

## Notes

- The UI uses React Native components and `StyleSheet`; the original browser CSS, Vite entry point, and DOM APIs were removed.
- The topic dropdown uses `@react-native-picker/picker`.
- The floating heart effect uses React Native's `Animated` API.
- The app currently stores posts and feedback in component state only. Data resets when the app reloads, matching the original in-memory Vite implementation.
