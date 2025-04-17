# 🏢 Trust Property Management Platform

A modern, responsive property management and listing platform built with **Next.js 15**. Easily browse, filter, and manage property listings with a clean UI and powerful search functionality.

## 📚 Table of Contents

- [✨ Features](#-features)
- [🧰 Tech Stack](#-tech-stack)
- [🚀 Getting Started](#-getting-started)

## ✨ Features

### 🏠 Property Management

- **Comprehensive Listings**
  - Apartments, houses, townhouses, studios, penthouses
  - Support for both rental and for-sale properties
  - Detailed descriptions, specs, and amenities

### 🔍 Search & Filtering

- **Advanced Filtering Options**
  - Filter by property type, price range, bedroom count
  - Toggle between Rent and Buy
  - Location-based search
  - Smart keyword search

### 💡 User Experience

- **Responsive, Modern UI**
  - Grid and list view modes
  - Optimized for all screen sizes
  - Smooth navigation and intuitive layout

---

## 🧰 Tech Stack

### ⚙️ Core Technologies

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks

### 🧩 UI Components & Utilities

- **Component Library**: Shadcn UI
- **Utility Libraries**:
  - Class Variance Authority (CVA)
  - Tailwind Merge
  - Lucide React Icons

### 🔧 Developer Tooling

- **Code Quality**:
  - ESLint
  - Prettier
  - TypeScript strict mode
- **Forms**: React Hook Form
- **Date Handling**: date-fns, React Day Picker

---

## 🚀 Getting Started

### Installation

1. **Clone the repository**

   ```bash
   https://github.com/Trust-dev-team/property_management_system_front.git
   cd property_management_system_front
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your configuration

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

   ## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server

### Project Structure

```
property-management-system-front/
├── public/                      # Public static files (images, icons, etc.)
├── src/                           # Source code
│   ├── app/                       # App Router structure
│   │   ├── (auth)/                # authentication pages
│   │   ├── (admin)/               # Admin dashboard routes
│   │   ├── (propery)/             # propery lists
│   │   ├── (machinery)/           # machinery lists
│   │   ├── (home)/                # landing page
│   │   ├── api/                   # API routes (e.g., auth, propery, machinery)
│   │   └── layout.tsx             # Root layout
│
│   ├── components/                # Reusable UI components
│   │   ├── ui/                    # Shadcn UI / design system components
│   │   ├── layout/                # Navbar, Sidebar, etc.
│   │   └── shared/                # Common components used across features
│
│   ├── lib/                       # Utilities, API clients, constants, etc.
│   │   ├── api/                   # Axios handlers
│   │   ├── utils/                 # General utility functions
│   │   └── constants/             # App-wide constants
│
│   ├── hooks/                     # Reusable custom hooks
│   ├── context/                   # React Context providers
│   ├── middleware.ts              # Next.js middleware (e.g., route guards)
│   └── types/                     # Global TypeScript types and interfaces
│
├── tsconfig.json                # TypeScript configuration
├── next.config.js               # Next.js configuration
├── package.json                 # Project metadata and dependencies
├── next-env.d.ts                # Type definitions for Next.js
├── README.md                    # Project documentation
└── node_modules/                # Auto-generated project dependencies




Made with ❤️ by Trust Technologies Dev Team
```
