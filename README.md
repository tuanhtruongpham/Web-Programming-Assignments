# Student Assignment Dashboard

A modern and responsive React + Vite dashboard for university assignments. Assignment 1 implements a Weather Dashboard using OpenWeatherMap APIs.

## Features

- React Router DOM navigation
- Modular assignment architecture
- Axios weather API service
- Responsive dashboard layout
- Plain CSS with modern cards, shadows, and hover states

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your environment file:

   ```bash
   cp .env.example .env
   ```

3. Add your OpenWeatherMap API key to `.env`:

   ```env
   VITE_WEATHER_API_KEY=YOUR_API_KEY
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Build

```bash
npm run build
```

## Project Structure

```text
src/
  assets/
  components/
  data/
  hooks/
  layouts/
  pages/
  services/
  styles/
  App.jsx
  main.jsx
```

Assignments 2, 3, and 4 are prepared as Coming Soon pages and can be replaced with new assignment pages later without changing the main layout.
