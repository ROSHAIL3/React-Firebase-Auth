# Auth + Hosting Demo App

A simple demonstration app showcasing authentication, protected routes, and cloud deployment.

## Features

- 🔐 Google & Email authentication via Firebase
- 🛡️ Protected dashboard routes
- 📝 Notes/Tasks CRUD functionality
- 🔑 Environment variable management

## Tech Stack

- **Frontend**: React + Vite
- **Authentication**: Firebase Auth
- **Routing**: React Router
- **Styling**: CSS3

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Firebase account

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Add your Firebase configuration to `.env`

5. Run the development server:
   ```bash
   npm run dev
   ```

## Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable Google and Email/Password providers
4. Copy your Firebase config to `.env`

## Project Structure

```
src/
├── components/        # React components
├── contexts/         # React contexts (Auth)
├── pages/           # Page components
├── services/        # Firebase services
├── styles/          # CSS files
└── main.jsx         # App entry point
```

## License

MIT
