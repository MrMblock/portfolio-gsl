# Gabriel Saint-Louis - Interactive 3D Portfolio
[![Ask DeepWiki](https://devin.ai/assets/askdeepwiki.png)](https://deepwiki.com/MrMblock/portfolio-gsl.git)

This repository contains the source code for my interactive 3D personal portfolio, built with React, Three.js, and Tailwind CSS. The portfolio is designed to be an immersive and engaging experience, showcasing my projects and skills through a unique, game-like interface.

**[Live Demo](https://gabriel-saintlouis.com/)**

## Features

*   **Interactive 3D Scene**: The homepage features a detailed 3D "hacker room" model that responds to mouse movements.
*   **Hidden Terminal**: A fully-featured terminal emulator is hidden within the 3D scene (accessible by clicking on desktop). It includes:
    *   Standard commands: `ls`, `cd`, `cat`, `clear`, `help`.
    *   Command history (up/down arrows) and tab autocompletion.
    *   Playable games: `snake`, `tictactoe`, `2048`.
    *   A background music player with `music` and `stop` commands.
    *   A hidden `exploitmedaddy` command that rewards persistent users with a prize wheel.
*   **Animated Project Showcase**: Projects are displayed using a 3D computer model that plays video demos of each application.
*   **Dynamic Sections**: The "Experience" section features a 3D character model with animations corresponding to different job roles.
*   **Smooth Page Transitions**: Custom video transitions provide a seamless experience when navigating between the main portfolio and the terminal.
*   **Responsive Design**: The application is optimized for a fluid experience across desktop, tablet, and mobile devices.

## Tech Stack

*   **Frontend**: React, Vite.js
*   **3D Graphics**: React Three Fiber, React Three Drei, Three.js
*   **Styling**: Tailwind CSS
*   **Animation**: GSAP (GreenSock Animation Platform)
*   **Routing**: React Router
*   **Linting/Formatting**: ESLint, Prettier

## Project Structure

The codebase is organized to separate concerns, with distinct directories for components, sections, static data, and public assets.

```
/
├── public/                 # Static assets (3D models, images, audio, video)
│   ├── assets/
│   └── models/
├── src/
│   ├── components/         # Reusable React components (3D objects, UI elements)
│   ├── constants/          # Site-wide constants and data (project info, nav links)
│   ├── sections/           # Major sections of the portfolio (Hero, About, Projects, Terminal)
│   ├── App.jsx             # Main application component with routing
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles and Tailwind directives
├── package.json            # Project dependencies and scripts
└── vite.config.js          # Vite configuration
```

## Local Development

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/mrmblock/portfolio-gsl.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd portfolio-gsl
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

### Available Scripts

*   `npm run dev`: Starts the development server.
*   `npm run build`: Bundles the application for production.
*   `npm run lint`: Lints the source code using ESLint.
*   `npm run preview`: Serves the production build locally for previewing.
