# CAPIS - Community-Aware Planning & Impact Simulator

CAPIS is an interactive web application designed to show citizens the potential environmental impact of urban development projects in their neighborhoods. It provides a simple, visual way for non-technical users to understand how proposed projects might affect key environmental metrics.

![CAPIS Screenshot](https://i.imgur.com/YOUR_SCREENSHOT_URL.png) <!-- Placeholder for a future screenshot -->

---

## ✨ Features

- **Interactive Map:** A fully interactive map powered by Leaflet and OpenStreetMap (no API key required).
- **Project Selection & Search:** Users can click on pre-defined project areas on the map to select them, or search for projects by name.
- **Dynamic Simulation:** A backend simulation calculates the potential environmental impact (Air Quality, Noise Level) based on the geometric size of the selected project.
- **Impact Dashboard:** A clean, modern dashboard visualizes the "Before vs. After" simulation results.
- **Modern UI/UX:** The user interface is built with React and styled with Tailwind CSS and **shadcn/ui** for a responsive and professional look and feel.

---

## 🛠️ Technology Stack

| Role | Key Technologies |
| :--- | :--- |
| **Frontend** | React, TypeScript, Vite, **Leaflet**, **Tailwind CSS**, **shadcn/ui** |
| **Backend** | Python, **FastAPI**, Uvicorn |
| **AI/ML (Simulation)** | Python, **Shapely** |

---

## 🚀 Getting Started

This project includes a setup script to make installation and execution simple.

### Prerequisites

- Python 3.8+ and `pip`
- Node.js and `npm`

### Quick Start

1.  **Navigate to the project root directory:**
    ```bash
    cd D:\CAPIS\capis-project
    ```
2.  **Run the setup script:**
    ```bash
    run.bat
    ```

That's it! The script will automatically install all dependencies for both the frontend and backend and start both servers in separate terminal windows.

Once the servers are running, open the local URL provided by the frontend server (usually `http://localhost:5173`) in your web browser.

---

## 📂 Project Structure

The project is organized into two main parts:

- `/backend`: The Python/FastAPI backend server, which handles the simulation logic and data serving.
- `/frontend`: The React/Vite frontend application, which provides the user interface and map visualization.
