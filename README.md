# SafeDismiss Pro - Learner Dismissal System

A modern React application built with Vite for managing student dismissal processes in schools. This system provides three main views: Parent App, School Dashboard, and Reception Management.

## Features

- **Parent Mobile App View**: Mobile-optimized interface for parents to check-in and track their child's dismissal status
- **School Dashboard**: Real-time monitoring of all students' dismissal statuses
- **Reception Management**: Manual override system for school staff to manage dismissals
- **QR Code Integration**: Secure check-in and exit verification using QR codes
- **Real-time Status Updates**: Live tracking of student status (In Class → Ready → In Transit → Dismissed)

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/sukanta-chowdhury/Learner-Dismissal_System.git
cd Learner-Dismissal_System
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # React entry point
│   └── index.css       # Tailwind CSS imports
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
└── package.json         # Dependencies and scripts
```

## Usage

### Parent View
- Select a student from the dropdown
- Scan the QR code at the school gate to check-in
- View the dismissal status and security pass
- Enter the verification code to confirm pickup

### Dashboard View
- Monitor all students' dismissal statuses in real-time
- View students called to gate and in transit
- Track overall statistics

### Reception View
- Search for students by name or parent name
- Manually update student dismissal status
- Override automatic processes when needed

## License

This project is open source and available under the MIT License.

## Contributing

Contributions, issues, and feature requests are welcome!
