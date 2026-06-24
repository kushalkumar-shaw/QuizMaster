# 🧠 Quiz Master

![Quiz Master Banner](https://via.placeholder.com/1200x400/3b82f6/ffffff?text=Quiz+Master)

**Quiz Master** is a modern, responsive, and highly interactive quiz application built with React and Tailwind CSS. It allows users to test their knowledge across multiple categories, track their scores, and compete on a local leaderboard!

## ✨ Features

- **Dynamic Quiz Interface**: Questions are grouped by Category and Difficulty.
- **Customizable Quiz Length**: Users can select exactly how many questions they want to tackle (or try all available questions!).
- **Timed Questions**: A dynamic countdown timer keeps the pressure on (30 seconds per question).
- **Comprehensive Results**: Visual score feedback with an animated circular progress bar and detailed breakdown of correct/wrong answers.
- **Local Leaderboard**: Automatically saves top scores locally so users can compete against themselves and friends.
- **Dark/Light Mode**: Full theme switching support synced with the user's system preference and toggleable via the Navigation Bar.
- **Modern UI/UX**: Built entirely with Tailwind CSS using smooth glassmorphism effects, gradient text, and micro-animations for an engaging experience.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing**: [React Router](https://reactrouter.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Hooks (`useState`, `useEffect`, `useContext`)
- **Data Persistence**: Browser `localStorage`

## 🚀 Getting Started

Follow these steps to run the application locally on your machine.

### Prerequisites

Make sure you have Node.js and npm installed.

### Installation

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone https://github.com/kushalkumar-shaw/QuizMaster.git
   cd QuizMaster
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

## 📁 Folder Structure

```text
src/
 ├── components/       # Reusable UI components (Navbar, QuizCard, Timer, ProgressBar)
 ├── context/          # React Context providers (ThemeContext for Dark/Light mode)
 ├── data/             # JSON array containing 45+ questions across different categories
 ├── pages/            # Main application views (Home, Quiz, Result, Leaderboard)
 ├── App.jsx           # Main routing setup
 ├── index.css         # Tailwind configurations and custom animation classes
 └── main.jsx          # Application entry point
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page if you want to contribute.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
