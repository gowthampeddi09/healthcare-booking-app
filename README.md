# HealthCare Booking Application

A modern, responsive web application for booking healthcare appointments with doctors. Built using React.js and styled with Tailwind CSS.

## Features

- **Doctor Listing**: Browse through a comprehensive list of healthcare professionals
- **Search Functionality**: Filter doctors by name or specialization
- **Doctor Profiles**: View detailed information about each doctor including experience, education, and availability
- **Appointment Booking**: Simple and intuitive booking form with date and time selection
- **Responsive Design**: Fully responsive interface that works on desktop, tablet, and mobile devices
- **Real-time Availability**: See doctor availability status at a glance

## Technologies Used

- **React.js** (v18.2.0) - Frontend framework
- **React Router** (v6.18.0) - Client-side routing
- **Tailwind CSS** (v3.3.5) - Utility-first CSS framework
- **Context API** - State management
- **JavaScript (ES6+)** - Programming language

## Project Structure

```
healthcare-booking-app/
├── node_modules/           
├── public/
│   ├── index.html
│   ├── favicon.ico
│   ├── manifest.json
│   └── doctors/           # Doctor profile images
│       ├── dr-sarah-johnson.jpg
│       ├── dr-michael-chen.jpg
│       ├── dr-emily-davis.jpg
│       └── dr-james-wilson.jpg
├── src/
│   ├── components/         # Reusable components
│   │   ├── DoctorCard.js
│   │   ├── SearchBar.js
│   │   ├── AppointmentForm.js
│   │   └── Layout.js
│   ├── context/           # Context providers
│   │   └── AppContext.js
│   ├── data/              # Mock data
│   │   └── doctors.js
│   ├── pages/             # Page components
│   │   ├── HomePage.js
│   │   └── DoctorProfile.js
│   ├── styles/
│   │   └── globals.css
│   ├── App.js             # Main app componen
│   ├── index.js           # Entry point
│   ├── App.css            
│   ├── index.css         
│   └── reportWebVitals.js
├── .gitignore
├── package.json
├── package-lock.json      
├── tailwind.config.js     
├── postcss.config.js      
└── README.md
```

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd healthcare-booking-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm eject` - Ejects from Create React App (one-way operation)

## Key Features Implementation

### Search Functionality
The search feature allows users to filter doctors by name or specialization in real-time. It's implemented using React's state management and provides instant feedback.

### Appointment Booking
The booking system includes:
- Form validation for all required fields
- Email format validation
- Date and time slot selection based on doctor availability
- Success confirmation messages

### Responsive Design
The application uses Tailwind CSS's responsive utilities to ensure a seamless experience across all devices. The layout adapts from a single column on mobile to a multi-column grid on larger screens.

## Challenges Faced and Solutions

### Challenge 1: State Management
**Problem**: Managing shared state between components without external libraries.
**Solution**: Implemented React Context API to provide a centralized state management solution that's lightweight and easy to maintain.

### Challenge 2: Form Validation
**Problem**: Ensuring data integrity while maintaining good user experience.
**Solution**: Created custom validation logic with real-time feedback and clear error messages, validating on both field blur and form submission.

