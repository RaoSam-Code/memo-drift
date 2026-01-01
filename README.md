# Memory Drift 🌌

**Memory Drift** is a conceptual note-taking application where your thoughts don't just sit in a list—they drift, float, and interact in a dynamic physics-based environment.

[**🚀 Live Demo**](https://RaoSam-Code.github.io/memo-drift/)

## ✨ Features

- **Orbit View**: Experience your notes as floating bodies in a physics simulation. They drift vertically over time and respond to gentle random forces, simulating the drifting nature of memory.
- **List View**: Switch to a traditional list view for quick scanning and management.
- **Physics Powered**: Built with `matter-js` to give every note mass, bounce, and friction.
- **Offline First**: All data is stored locally using IndexedDB, ensuring your memories are always with you.
- **Categorization**: Tag notes with statuses like "Normal", "Pending", "Error", "Reviewing", or "Canceled", visually represented by color-coded indicators.
- **Mobile Ready**: Optimized for touch interactions and packaged for Android using Capacitor.

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Physics**: [matter-js](https://brm.io/matter-js/)
- **Storage**: [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) (via `idb`)
- **Styling**: CSS Modules + [Lucide React](https://lucide.dev/) + [Framer Motion](https://www.framer.com/motion/)
- **Mobile**: [Capacitor](https://capacitorjs.com/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/RaoSam-Code/memo-drift.git
   cd memory-drift
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

## 📱 Mobile Development (Android)

This project is configured with Capacitor for Android deployment.

1.  Sync the web code to the native project:
    ```bash
    npx cap sync
    ```

2.  Open the project in Android Studio:
    ```bash
    npx cap open android
    ```

3.  Run on an emulator or connected device via Android Studio.

## 📂 Project Structure

- `src/components`: UI components (AppShell, NoteList, PhysicsScene, etc.)
- `src/physics`: Physics engine logic and gravity calculations.
- `src/store`: Data persistence layer (IndexedDB wrappers).
- `src/types`: TypeScript definitions.

## 🎨 Design Philosophy

Memory Drift is designed to feel "alive". Unlike static note apps, the interface has innate movement. Notes that are not pinned will slowly drift, mimicking how memories fade or surface over time. The "Orbit" mode provides a spatial way to organize thoughts, while the "List" mode offers utility when you need it.
