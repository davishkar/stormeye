# React Weather App with Firebase

## Overview

This document outlines the plan for creating a modern, secure, and production-ready React weather web app. The app will be built with Vite, React, and Tailwind CSS, and will integrate with Firebase for user authentication and data storage. It will fetch live weather data from the OpenWeatherMap API.

## Features

*   **Frontend:**
    *   Built with React (Vite) and Tailwind CSS.
    *   Clean, modern UI with a gradient or glassmorphism design.
    *   City search input with a "Get Weather" button.
    *   Display of city, country, current temperature (°C), weather description, icon, humidity, wind speed, and "feels like" temperature.
    *   Responsive layout for both mobile and desktop.
*   **Firebase Integration:**
    *   Firebase Firestore to store recently searched cities for each user.
    *   Firebase Authentication for email/password or Google login.
    *   Firebase Hosting for deployment.
    *   Secure storage of API keys using Firebase Environment Variables.
*   **Application Features:**
    *   Save and display a list of recently searched cities from Firestore.
    *   Automatically load the weather for the last searched city upon user login.
    *   Handle invalid city names with clear error messages.
    *   Include a loading spinner during data fetching.
    *   Incorporate smooth animations using Framer Motion.
*   **Code Structure:**
    *   `/src/App.jsx`: Main application logic.
    *   `/src/components/SearchBar.jsx`: Component for the city search input.
    *   `/src/components/WeatherCard.jsx`: Component for displaying weather information.
    *   `/src/firebase.js`: Firebase configuration and initialization.
    *   `/src/hooks/useWeather.js`: Custom hook for fetching data from the OpenWeatherMap API.
*   **Firebase Rules (Firestore):**
    *   Allow read/write access only for authenticated users.
    *   Store weather history under each user's unique ID (UID).
*   **Bonus Features:**
    *   Add a "Dark Mode" toggle using Tailwind's `dark` variant.
    *   Optionally include a 7-day forecast using OpenWeather's "One Call API".

## Plan

1.  **Set up the development environment:**
    *   Install necessary dependencies: `react-router-dom`, `firebase`, `framer-motion`, `tailwind-css`, `postcss`, `autoprefixer`.
2.  **Configure Firebase:**
    *   Create a new Firebase project.
    *   Set up Firebase Authentication and Firestore.
    *   Create the `firebase.js` configuration file.
3.  **Build the React components:**
    *   Create the `SearchBar`, `WeatherCard`, and other UI components.
4.  **Implement the OpenWeatherMap API integration:**
    *   Create the `useWeather` custom hook to fetch weather data.
5.  **Integrate Firebase functionality:**
    *   Implement user authentication.
    *   Connect to Firestore to save and retrieve user data.
6.  **Add styling and animations:**
    *   Apply Tailwind CSS for a modern look and feel.
    *   Add Framer Motion animations for a smooth user experience.
7.  **Deploy the application:**
    *   Deploy the final app to Firebase Hosting.
