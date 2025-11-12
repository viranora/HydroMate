# HydroMate: Water Tracker

A simple yet detailed water tracking application built with React Native (Expo) to help you stay hydrated. This app allows you to track your daily water consumption, set personal goals, view your progress, and toggle between light and dark modes.

## 📸 Screenshots



## ✨ Features

* **Daily Tracking:** Log water intake throughout the day.
* **Persistent Storage:** Your daily intake, goal, and theme preference are saved locally on your device using `AsyncStorage`. The daily log automatically resets each day.
* **Custom Goals:** Manually set your own daily hydration goal.
* **Smart Goal Calculator:** Get a personalized daily goal recommendation based on your weight (kg) and activity level (Low, Medium, High).
* **Quick Add:** Add pre-set amounts with quick-add buttons (e.g., 200ml glass, 500ml bottle).
* **Custom Add:** A text input to log any custom amount of water.
* **7-Day Statistics:** View a bar chart of your water consumption over the last week.
* **Statistics Summary:** See your 7-day average intake compared to your current goal.
* **Dual Theme Support:** Includes a toggle in the Settings screen for both Light and Dark modes. The app also respects your system's default theme on first launch.

## 💻 Tech Stack

This project was built using the following technologies:

* **React Native (Expo):** The core framework for building the app.
* **React Navigation (Bottom Tabs):** For tab-based navigation between the Home, Stats, and Settings screens.
* **React Context API:** Used for global state management of:
    * `GoalContext`: Manages the user's daily goal across all screens.
    * `ThemeContext`: Manages the current app theme (light/dark).
* **AsyncStorage:** For all persistent local data storage.
* **React Native Chart Kit:** To render the 7-day statistics bar chart.
* **React Native SVG:** A required dependency for the chart kit.

## 🚀 Getting Started

To run this project locally, follow these steps:

1.  **Clone the repository (or download the source code):**

2.  **Navigate to the project directory:**
    ```bash
    cd HydroMate
    ```

3.  **Install NPM packages:**
    *(This will install React Native, Expo, and all other dependencies listed in `package.json`)*
    ```bash
    npm install
    ```

4.  **Run the application:**
    ```bash
    npx expo start
    ```

This will open the Metro bundler. You can scan the QR code with the **Expo Go** app on your Android or iOS device to run the app in development mode.

by nora..
