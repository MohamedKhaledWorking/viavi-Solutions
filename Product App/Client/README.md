# Lumina Catalog & Analytics

A modern, responsive product catalog and analytics dashboard built with React, Vite, Tailwind CSS, and Recharts.

## Features

- **Product Catalog**: Browse products with advanced filtering (category, price, tags) and sorting.
- **Product Details**: Comprehensive product view with image gallery, technical specifications, and related items.
- **Analytics Dashboard**: Real-time visualization of views, purchases, and category distribution.
- **Theme Support**: Seamless light and dark mode integration.
- **Responsive Design**: Optimized for all screen sizes, from mobile to desktop.
- **State Management**: Persisted "Recently Viewed" items and simulated analytics counters.

## Tech Stack

- **Frontend**: React 19, Vite
- **Routing**: React Router Dom
- **Styling**: Tailwind CSS
- **Animations**: Motion (Framer Motion)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Utilities**: date-fns, clsx, tailwind-merge

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

- `src/components`: Reusable UI and feature-specific components.
- `src/context`: Application state and theme management.
- `src/lib`: Mock data, utility functions, and constants.
- `src/pages`: Main application routes and page layouts.
- `src/types`: TypeScript interfaces and types.
