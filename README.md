# 🎬 Netflix Lite

A performance-focused movie discovery SPA built with **React.js**, **Vite**, and the **TMDB API**. Netflix Lite allows users to discover popular movies, search for titles, load more movies automatically while scrolling, save favorites, and find movie recommendations based on their mood using Gemini AI.

## 🚀 Live Demo

Add your deployed project URL here:

```text
Coming soon
```

## ✨ Features

### 🎥 Popular Movies

Fetches and displays popular movies from the TMDB API in a responsive CSS Grid.

Each movie card includes:

* Movie poster
* Movie title
* Release year
* Rating
* Favorite button

### 🔎 Movie Search

Search for movies using the TMDB Search API.

The search input uses **500ms debouncing** to avoid making an API request for every keystroke.

```text
User types
    ↓
Wait 500ms
    ↓
Search request
    ↓
Display results
```

### ♾️ Infinite Scroll

Uses the browser's `IntersectionObserver` API to automatically load the next page when the user reaches the bottom of the movie grid.

```text
User scrolls
    ↓
Sentinel enters viewport
    ↓
IntersectionObserver triggers
    ↓
Next TMDB page loads
    ↓
Movies are appended
```

### ❤️ Favorites

Users can save movies to their favorites list.

Favorites are persisted using:

```text
localStorage
```

This means favorites remain available after refreshing the browser.

### 🤖 AI Mood Matcher

Users can describe their mood, for example:

```text
I want something funny and relaxing
```

The Gemini API recommends a movie title, which is then automatically searched through TMDB.

```text
Mood
  ↓
Gemini AI
  ↓
Movie title
  ↓
TMDB Search
  ↓
Movie results
```

The Gemini API key is protected on the backend using an Express server.

### 🖼️ Lazy Image Loading

Movie poster images use:

```html
loading="lazy"
```

This prevents all movie images from loading at once and helps reduce the initial page payload.

### 🛡️ Adult Content Filtering

TMDB API requests use adult-content filtering.

## 🧰 Tech Stack

### Frontend

* React.js
* Vite
* React Router
* JavaScript
* CSS

### Backend

* Node.js
* Express.js
* CORS
* dotenv

### APIs

* TMDB API
* Google Gemini API

## 📁 Project Structure

```text
netflix-lite/
│
├── public/
│   ├── favicon.svg
│   └── placeholder-movie.jpg
│
├── server/
│   ├── server.js
│  
│
├── src/
│   ├── components/
│   │   ├── Favorites.jsx
│   │   ├── Header.jsx
│   │   ├── MoodMatcher.jsx
│   │   ├── MovieCard.jsx
│   │   ├── MovieGrid.jsx
│   │   └── SearchBar.jsx
│   │
│   ├── hooks/
│   │   ├── useDebounce.js
│   │   └── useLocalStorage.js
│   │
│   ├── pages/
│   │   └── Home.jsx
│   │
│   ├── services/
│   │   └── tmdbApi.js
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd netflix-lite
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the TMDB API

Create a `.env` file in the project root:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
```

### 4. Configure the Gemini API

Create:

```text
server/.env
```

Add:

```env
GEMINI_API_KEY=your_gemini_api_key
```

### 5. Start the backend

```bash
node server/server.js
```

The backend runs on:

```text
http://localhost:5000
```

### 6. Start the frontend

Open another terminal:

```bash
npm run dev
```

The frontend runs on the Vite development URL shown in your terminal.


## ⚡ Performance Optimizations

This project focuses on client-side performance and optimization.

Implemented optimizations include:

* 500ms debounced API search
* Infinite scrolling with `IntersectionObserver`
* Native lazy loading for movie images
* `AbortController` for cancelling outdated requests
* Duplicate movie prevention using `Set`
* localStorage persistence for favorites
* Production JavaScript minification through Vite
* Optimized TMDB image sizes
* Backend API protection for the Gemini API key

## ♿ Accessibility

The project was tested with Lighthouse and achieved:

* **Accessibility: 100**
* **Best Practices: 100**

## 🧪 Production Build

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

The production build should be used for final Lighthouse performance testing.

## 🎯 Learning Outcomes

This project demonstrates:

* React component architecture
* React Router navigation
* API integration
* Debouncing
* Infinite scrolling
* Intersection Observer
* AbortController
* localStorage state persistence
* Backend API proxying
* Gemini AI integration
* Image lazy loading
* Performance optimization
* Accessibility best practices

## ⚠️ Disclaimer

This project is a learning project and is not affiliated with Netflix.

Movie data and images are provided by TMDB.

This product uses the TMDB API but is not endorsed or certified by TMDB.

## 👨‍💻 Author

**Nishant Sharma**

Built as a React performance optimization project.
