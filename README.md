# Product Dash

A modern, responsive dashboard application for managing and viewing products. Built with React, Tailwind CSS, and Recharts.

## 🚀 Features

- **Dynamic Dashboard**: Visualize product data with interactive charts (Recharts).
- **Product Management**: Browse through a comprehensive list of products with pagination.
- **Detailed Views**: View in-depth information about individual products.
- **Search & Filter**: Find products quickly with debounced search functionality.
- **User Profiles**: Manage and view user profile information.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop screens.
- **Authentication**: Secure login flow with branding and testimonials.

## 🛠️ Tech Stack

- **Frontend**: React (with TypeScript)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **State Management**: Zustand
- **API**: Axios for fetching data from the DummyJSON API

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## 💻 Local Setup Instructions

Follow these steps to get the project up and running on your local machine:

1. **Clone the project**

   ```bash
   # If you have the files locally, navigate to the project directory
   cd Task
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Environment Configuration**
   The project uses the [DummyJSON API](https://dummyjson.com/) by default. No additional environment variables are strictly required for the base functionality.

4. **Run the Development Server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173` (or the port specified in your terminal).

## 🔨 Available Scripts

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the application for production (stored in the `/dist` folder).
- `npm run preview`: Previews the production build locally.
- `npm run lint`: Runs ESLint to check for code quality issues.

## 📱 Responsiveness

The app is built with a mobile-first approach. Key responsive features include:

- Collapsible sidebar with a mobile menu overlay.
- Dynamic grid layouts that adjust based on screen width.
- Responsive chart dimensions and labels.

---
