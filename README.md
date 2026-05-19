# 🎬 Premium Expo Movie Explorer

[![Expo](https://img.shields.io/badge/Expo-000000?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![NativeWind](https://img.shields.io/badge/NativeWind-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://nativewind.dev/)
[![Appwrite](https://img.shields.io/badge/Appwrite-FD366E?style=for-the-badge&logo=appwrite&logoColor=white)](https://appwrite.io/)

**This premium movie explorer** is a high-performance, feature-rich universal mobile application designed to search and explore the latest and trending movies. Built on top of **React Native** and **Expo**, it delivers an outstanding user experience with modern UI transitions, fluid scrolling, and robust backend storage integration using **Appwrite**.

---

## ✨ Key Features

- 🔍 **Real-Time Movie Discovery**: Query the database using **The Movie Database (TMDB) API** with native debounced inputs for zero lag.
- 🔥 **Dynamically Tracked Trends**: Powered by **Appwrite Databases**, search queries are captured and aggregated in real-time to compute the top 5 most trending movies.
- 🎭 **Rich Movie Details**: Explore granular information including high-definition posters, overview, genres, runtime, release status, rating breakdown, budget, revenue, and production teams.
- 🎨 **Gorgeous Modern Design**: Premium dark mode theme optimized with **NativeWind** (Tailwind CSS for React Native) to provide glassmorphic layers, custom typography, and vibrant details.
- ⚙️ **Type-Safe Architecture**: Written entirely in **TypeScript** with clean routing utilizing **Expo Router v5**.

---

## 🛠️ Tech Stack & Integration

- **Frontend Core**: React Native (0.79.x), Expo SDK 53, React 19
- **Routing**: Expo Router (File-based navigation with tabs and details layouts)
- **Styling**: NativeWind (v4), Tailwind CSS
- **APIs & Data Fetching**: TMDB (The Movie Database) API with customized custom fetch hooks (`useFetch`)
- **Backend & Database**: Appwrite (React Native Appwrite SDK) for logging searches and aggregating trending statistics

---

## 📁 Repository Structure

```text
movieapp/
├── app/                        # Expo Router Navigation Pages
│   ├── (tabs)/                 # Main Navigation Bar
│   │   ├── _layout.tsx         # Bottom Tabs Layout
│   │   ├── index.tsx           # Home Dashboard (Trending & Latest Movies)
│   │   ├── profile.tsx         # User Profile Screen (Placeholder)
│   │   ├── saved.tsx           # Saved Movies / Bookmark Screen (Placeholder)
│   │   └── search.tsx          # Real-time Search Panel (Debounced query + Appwrite tracking)
│   ├── movies/
│   │   └── [id].tsx            # Dynamic Movie Detailed View Screen
│   ├── _layout.tsx             # Root Entry Layout and Theme Config
│   └── globals.css             # NativeWind Global Tailwind Configuration
├── components/                 # Reusable UI Components
│   ├── MovieCard.tsx           # Single Movie item card
│   ├── SearchBar.tsx           # Standardized, high-performance search input
│   └── TrendingCard.tsx        # Styled card displaying top searched movie entries
├── constants/                  # Color configurations, static assets, and logos
├── interfaces/                 # Shared TypeScript Type Interfaces
├── services/                   # Backend services and API Fetch hooks
│   ├── api.ts                  # TMDB API handler configuration & requests
│   ├── appwrite.ts             # Appwrite Database configuration (Search logging & aggregation)
│   └── useFetch.ts             # Standardized Async State Hook (loading, error, refetch, reset)
├── .env.example                # Sample environment file template
├── package.json                # Project dependencies and configurations
└── tailwind.config.js          # Tailwind styling customization and theme definitions
```

---

## 🚀 Getting Started

Follow these step-by-step instructions to get a local development copy of FlickSphere running on your machine.

### 📋 Prerequisites

Ensure you have **Node.js** (v18 or higher recommended) and the appropriate package manager installed. You will also need an Android/iOS emulator, or the **Expo Go** app on your physical device.

### 🔌 Step 1: Clone and Install Dependencies

```bash
# Clone the repository
git clone https://github.com/your-username/movieapp.git
cd movieapp

# Install package dependencies
npm install
```

### 🔑 Step 2: Configure Environment Variables

Create a `.env` file in the root directory. You can copy the structure defined in `.env.example`:

```bash
cp .env.example .env
```

Open the `.env` file and populate it with your official API tokens and Database credentials:

```ini
# TMDB API Credentials (Get yours at https://www.themoviedb.org/)
EXPO_PUBLIC_MOVIE_API_KEY=your_tmdb_bearer_token

# Appwrite Credentials (Get yours at https://appwrite.io/)
EXPO_PUBLIC_APPWRITE_PROJECT_ID=your_appwrite_project_id
EXPO_PUBLIC_APPWRITE_DATABASE_ID=your_appwrite_database_id
EXPO_PUBLIC_APPWRITE_COLLECTION_ID=your_appwrite_collection_id
```

### 🛰️ Step 3: Run the Application

Start the Expo Development Server:

```bash
npm run start
```

Once the terminal outputs the Metro bundler QR code, you can test it on your platform of choice:

- **Mobile (Expo Go)**: Scan the QR code using your iOS Camera or the Expo Go app on Android.
- **Android Emulator**: Press `a` in the terminal logs to boot the app in your Android virtual device.
- **iOS Simulator**: Press `i` in the terminal logs to boot the app in Xcode's simulator.
- **Web**: Press `w` to run the browser version of the application.

---

## 🔒 Security Best Practices

> [!WARNING]
> Never commit `.env` files or API secrets directly to Git. Ensure that your `.gitignore` is updated to exclude `.env` files. This project is preloaded with an optimized `.gitignore` that secures developer credentials.

---

## 🤝 Contributing

Contributions make the open-source community an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more details.
