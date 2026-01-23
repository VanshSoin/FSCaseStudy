<img width="1919" height="1066" alt="Screenshot 2026-01-22 192644" src="https://github.com/user-attachments/assets/c1ba29c0-ca45-449f-a59a-195c0f8c59ff" />
<img width="1919" height="1079" alt="Screenshot 2026-01-22 192636" src="https://github.com/user-attachments/assets/2245ce9a-93d1-4feb-bd50-c3c2dcd45885" />
<img width="1919" height="1079" alt="Screenshot 2026-01-22 192624" src="https://github.com/user-attachments/assets/9e183f5b-70cd-444e-9923-0281ecb262c6" />
<img width="1919" height="1079" alt="Screenshot 2026-01-22 192613" src="https://github.com/user-attachments/assets/03c889f0-07a1-4789-8f4a-7ff251ba9031" />
<img width="1919" height="1079" alt="Screenshot 2026-01-22 192551" src="https://github.com/user-attachments/assets/5b4ff092-cd4d-4a5b-a8e4-acdaf6977126" />
# Student Course Management Portal

A responsive, frontend-only Single Page Application built with React that allows students to manage their course enrollments and provide feedback.

## Features

✅ **User Authentication UI** - Login and Register pages (frontend simulation)
✅ **Course Management** - Browse and enroll in courses
✅ **Enrollment System** - View enrolled courses and unenroll
✅ **Feedback System** - Submit course feedback with ratings and comments
✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
✅ **Modern UI** - Built with Material UI components and Bootstrap
✅ **Client-side Routing** - React Router DOM for navigation
✅ **State Management** - All data handled in React state (no backend)

## Tech Stack

- **Frontend Framework**: React 18
- **Routing**: React Router DOM v6
- **UI Components**: Material UI (MUI)
- **Styling**: Bootstrap 5
- **State Management**: React Hooks (useState)

## Project Structure

```
src/
├── components/
│   ├── NavBar.js              # Navigation bar component
│   ├── Home.js                # Home/landing page
│   ├── Login.js               # Login form (UI only)
│   ├── Register.js            # Registration form (UI only)
│   ├── Dashboard.js           # Student dashboard
│   ├── CourseList.js          # Available courses listing
│   ├── EnrolledCourses.js     # Student's enrolled courses
│   ├── Feedback.js            # Feedback submission form
│   └── ProtectedRoute.js      # Route protection component
├── data/
│   └── coursesData.js         # Static course data
├── styles/
│   └── AuthStyles.css         # Authentication styles
├── App.js                     # Main app component with routing
├── index.js                   # React entry point
├── index.css                  # Global styles
└── package.json              # Project dependencies

public/
└── index.html                # HTML template
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone or navigate to the project directory**
```bash
cd "e:\Case Study"
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

4. **Open in browser**
- The app will automatically open at `http://localhost:3000`

## How to Use

### Authentication
- Click **"Login"** or **"Register"** on the home page
- For login: Use any email format and password (minimum 6 characters)
- For registration: Fill in all fields and confirm password

### Exploring Courses
- After login, navigate to **"Courses"** to view all available courses
- Click **"Enroll Now"** to enroll in a course
- The button will change to **"Already Enrolled"** if you're enrolled

### Viewing Enrolled Courses
- Go to **"My Courses"** to see all your enrolled courses
- Click **"Unenroll"** to remove a course from your enrollment

### Providing Feedback
- Navigate to **"Feedback"** page
- Select an enrolled course
- Add a rating (1-5 stars) and comments
- Click **"Submit Feedback"** to save

### Dashboard
- View your learning journey overview
- See total enrolled courses and progress
- Get quick tips for your learning

## Key Features Explained

### Duplicate Enrollment Prevention
- The system prevents enrolling in the same course twice
- An alert message confirms if you're already enrolled

### Success Notifications
- Snackbar alerts show success/warning messages
- Auto-hide after 4 seconds

### Responsive Design
- Bootstrap grid system ensures mobile-friendly layout
- All components adapt to different screen sizes
- Touch-friendly buttons and forms

### State Management
- All data stored in React state
- No persistence between sessions (page refresh resets data)
- Feedback, enrollments, and user info maintained in memory

## UI/UX Highlights

✨ **Gradient Backgrounds** - Professional color schemes
✨ **Card-based Layout** - Clean course presentation
✨ **Loading States** - Disabled buttons on action
✨ **Form Validation** - Client-side validation messages
✨ **Hover Effects** - Interactive card animations
✨ **Icons** - Material UI icons for visual clarity
✨ **Color Coding** - Status indicators and badges
✨ **Typography** - Clear hierarchy and readability

## Course Data

The application includes 6 sample courses with:
- Course title and description
- Instructor name
- Difficulty level (Beginner/Intermediate/Advanced)
- Duration
- Rating and student count
- Placeholder images

## Limitations

⚠️ **Frontend Only**: No data persistence across sessions
⚠️ **No Real Authentication**: Login is simulated (no credentials verification)
⚠️ **No Database**: All data exists in memory
⚠️ **No Email Verification**: Registration is UI-only
⚠️ **No Real API**: All course data is static

## Development

### Available Scripts

```bash
npm start       # Start development server
npm build       # Build for production
npm test        # Run tests
npm eject       # Eject from Create React App (not reversible)
```

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements (Not Included)

- Backend API integration
- Real database with persistence
- User authentication with JWT
- Email verification
- Payment integration
- Progress tracking
- Certificate generation
- Discussion forums
- Video content support

## Contributing

This is a learning project. Modifications and enhancements are welcome!

## License

This project is free to use and modify for educational purposes.

---

**Built with ❤️ as a demonstration of React frontend capabilities**
