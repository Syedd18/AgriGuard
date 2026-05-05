# AgriGuard 🌾

A comprehensive agricultural monitoring and drone fleet management platform built with modern web technologies. AgriGuard enables farmers and agricultural professionals to monitor crop health, manage UAV operations, analyze satellite imagery, and receive real-time alerts about field anomalies.

![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)
![React](https://img.shields.io/badge/React-19.2.4-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.4.0-646cff?logo=vite)
![Node](https://img.shields.io/badge/Node-LTS-339933?logo=node.js)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Configuration](#configuration)
  - [Running the Project](#running-the-project)
- [Available Scripts](#available-scripts)
- [Features Overview](#features-overview)
- [Component Documentation](#component-documentation)
- [API Integration](#api-integration)
- [Contributing](#contributing)
- [License](#license)
- [Support](#support)

---

## ✨ Features

### Core Functionality
- **Dashboard**: Real-time overview of farm operations and key metrics
- **Mission Control**: Plan and execute autonomous drone flights
- **Fleet Management**: Monitor and control multiple UAVs
- **Crop Analysis**: Advanced crop health analysis and recommendations
- **Real-time Mapping**: Interactive map with Leaflet integration
- **Camera Feed**: Live camera monitoring and surveillance
- **Anomaly Detection**: Automatic detection of field anomalies
- **Analytics**: Comprehensive data visualization and reporting

### Advanced Features
- **Notification System**: Real-time alerts and notifications
- **Activity Logging**: Track all system activities
- **Admin Portal**: Administrative controls and management
- **System Monitoring**: Monitor system health and performance
- **Backup Management**: Data backup and recovery management
- **User Settings**: Customizable user preferences
- **Authentication**: Secure user authentication and authorization

---

## 🛠️ Tech Stack

### Frontend
- **React** (19.2.4) - UI library
- **React Router** (7.13.1) - Client-side routing
- **Vite** (5.4.0) - Next-generation build tool

### Styling & UI
- **Tailwind CSS** (4.2.4) - Utility-first CSS framework
- **PostCSS** (8.4.45) - CSS transformation
- **Lucide React** (0.577.0) - Icon library

### Data & Visualization
- **Recharts** (3.8.0) - Charting library
- **Leaflet** (1.9.4) - Interactive mapping
- **React Leaflet** (5.0.0) - React bindings for Leaflet

### Backend & Database
- **Supabase** (2.38.4) - Backend-as-a-service platform
- **PostgreSQL** - Database (via Supabase)

### Development Tools
- **@vitejs/plugin-react-swc** (3.5.0) - SWC compiler for React
- **Autoprefixer** (10.4.27) - CSS vendor prefixing

---

## 📁 Project Structure

```
AgriGuard/
├── src/
│   ├── components/              # Reusable React components
│   │   ├── ActivityFeed.jsx
│   │   ├── AlertDisplay.jsx
│   │   ├── AnomalyDetection.jsx
│   │   ├── BatteryStatus.jsx
│   │   ├── CameraFeed.jsx
│   │   ├── DroneMap.jsx
│   │   ├── MissionPlanner.jsx
│   │   ├── Navbar.jsx
│   │   ├── NotificationCenter.jsx
│   │   ├── ProfileModal.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   └── SurveillanceChart.jsx
│   ├── context/                 # React Context for state management
│   │   ├── AlertContext.jsx
│   │   └── AuthContext.jsx
│   ├── hooks/                   # Custom React hooks
│   ├── lib/                     # Utility libraries
│   │   └── supabaseClient.js
│   ├── pages/                   # Page components (routes)
│   │   ├── AdminActivityPanel.jsx
│   │   ├── AdminPortal.jsx
│   │   ├── Analytics.jsx
│   │   ├── Auth.jsx
│   │   ├── BackupManagement.jsx
│   │   ├── Camera.jsx
│   │   ├── CropAnalysis.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Debug.jsx
│   │   ├── FleetManagement.jsx
│   │   ├── FlightManagement.jsx
│   │   ├── Home.jsx
│   │   ├── MapView.jsx
│   │   ├── MissionControl.jsx
│   │   ├── Notifications.jsx
│   │   ├── Settings.jsx
│   │   └── SystemMonitoring.jsx
│   ├── services/                # API services
│   │   ├── activityLogService.js
│   │   ├── alertService.js
│   │   ├── cropAnalysisService.js
│   │   └── uavFleetService.js
│   ├── App.jsx                  # Root component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template
├── package.json                 # Project dependencies
├── vite.config.js               # Vite configuration
├── postcss.config.js            # PostCSS configuration
├── .env.example                 # Environment variables example
├── .env.local                   # Local environment variables
└── .gitignore                   # Git ignore rules
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your system:
- **Node.js** (LTS version recommended, 16.x or higher)
- **npm** (comes with Node.js) or **yarn**
- **Git** (for version control)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/agriguard.git
   cd AgriGuard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

### Configuration

1. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

2. **Update `.env.local`** with your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

   > Get these values from your [Supabase Dashboard](https://app.supabase.com)

3. **Verify Supabase connection** in [src/lib/supabaseClient.js](src/lib/supabaseClient.js)

### Running the Project

#### Development Server
```bash
npm run dev
```
The application will be available at `http://localhost:5173/`

#### Build for Production
```bash
npm run build
```

#### Preview Production Build
```bash
npm run preview
```

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview the production build locally |

---

## 🎯 Features Overview

### Dashboard
Central hub displaying:
- Key performance metrics
- Real-time farm data
- Quick access to main features
- Activity summary

### Mission Control
Plan and manage drone operations:
- Create and schedule missions
- Real-time flight monitoring
- Weather and safety checks
- Flight history and logs

### Crop Analysis
Advanced agricultural analytics:
- Crop health assessment
- Disease detection
- Yield predictions
- Satellite imagery analysis
- Recommendations and insights

### Real-time Monitoring
- Interactive map with geolocation
- Live camera feeds
- Battery status tracking
- Anomaly detection system
- Alert notifications

### Admin Management
- User management
- System configuration
- Activity monitoring
- Backup and recovery

---

## 📦 Component Documentation

### Key Components

#### `Dashboard.jsx`
Main landing page after authentication. Displays overview of all farm operations and metrics.

#### `MissionControl.jsx`
Comprehensive mission planning and execution interface with real-time flight tracking.

#### `CropAnalysis.jsx`
Advanced analysis page for crop health, disease detection, and yield predictions.

#### `FleetManagement.jsx`
Manage all UAVs in fleet, including status, battery, and maintenance schedules.

#### `Navbar.jsx`
Top navigation component with user menu and quick actions.

#### `Sidebar.jsx`
Left navigation sidebar with route links and user profile.

#### `NotificationCenter.jsx`
Centralized notification management and display system.

---

## 🔌 API Integration

### Supabase Integration
All backend operations are handled through Supabase:
- Authentication
- Real-time database operations
- File storage
- Edge functions (if configured)

### Services

#### `activityLogService.js`
Handles logging of all user activities and system events.

#### `alertService.js`
Manages alerts, notifications, and anomaly alerts.

#### `cropAnalysisService.js`
Handles crop analysis data and recommendations.

#### `uavFleetService.js`
Manages UAV fleet data, missions, and status.

---

## 🔐 Authentication

The application uses JWT tokens via Supabase for authentication:
1. Users authenticate in the `Auth.jsx` page
2. Tokens are stored in context via `AuthContext.jsx`
3. Protected routes use `ProtectedRoute.jsx` component
4. All API calls include authentication headers

---

## 🛠️ Development Guidelines

### Component Creation
- Place reusable components in `src/components/`
- Place page components in `src/pages/`
- Use functional components with hooks
- Follow React naming conventions (PascalCase)

### Styling
- Use Tailwind CSS classes
- Custom styles in `index.css` if needed
- Maintain consistent spacing and colors

### State Management
- Use React Context for global state
- Use `useState` for local component state
- Use `useEffect` for side effects
- Create custom hooks in `src/hooks/` for reusable logic

---

## 📝 Contributing

We welcome contributions! Here's how to get started:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Code Style
- Use ESLint for code quality
- Follow existing code patterns
- Write descriptive commit messages
- Add comments for complex logic

---

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

---

## 📞 Support

For support, issues, or questions:
- Open an issue on GitHub
- Contact the development team
- Check existing documentation

---

## 🙏 Acknowledgments

- React team for an amazing UI library
- Supabase for backend infrastructure
- Tailwind CSS for utility-first styling
- Leaflet community for mapping capabilities
- All contributors and supporters

---

## 📊 Project Status

**Current Version:** 1.0.0  
**Last Updated:** May 2026  
**Status:** Active Development

---

## 🔮 Future Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced ML models for crop analysis
- [ ] Integration with more sensor types
- [ ] Offline mode support
- [ ] Multi-language support
- [ ] Enhanced reporting features

---

**Made with ❤️ for agricultural innovation**
