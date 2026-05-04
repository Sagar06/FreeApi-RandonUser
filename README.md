# Random Users UI

A modern React application that fetches and displays random user profiles from the [FreeAPI](https://freeapi.app/) Random Users API.

## Features

✨ **Live User Profiles** - Fetch random user data from a public API
🎨 **Clean UI Design** - Modern card-based layout with responsive design
🌙 **Dark Mode Support** - Automatic dark mode based on system preferences
📱 **Responsive** - Works seamlessly on desktop, tablet, and mobile
⚡ **Fast Performance** - Built with Vite for optimal speed
🎯 **Pagination** - Load multiple pages of random users

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool
- **Tailwind CSS v4** - Styling (using `@tailwindcss/vite` plugin)
- **FreeAPI** - Random Users API

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd FreeApi-RandonUser
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5176`

## API Structure

The application fetches from: `https://api.freeapi.app/api/v1/public/randomusers`

### Response Data Includes:
- User Name & Title
- Profile Picture (large, medium, thumbnail)
- Email & Phone Numbers
- Location Details
- Age & Date of Birth
- Nationality

## Project Structure

```
src/
├── components/
│   └── UserCard.jsx      # Individual user card component
├── App.jsx               # Main app component
├── main.jsx              # React entry point
├── index.css             # Global styles + Tailwind v4 import
└── App.css               # Additional component styles
```

## Features Explained

### UserCard Component
Displays a single user profile with:
- Profile image
- Full name and title
- Contact information (email, phone)
- Location details
- Age information
- Full address
- Country badge

### App Component
- Fetches data from the Random Users API
- Handles pagination
- Error handling
- Loading states
- Responsive grid layout

## Building for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

## Deployment

This app can be easily deployed to:
- **Vercel** - `vercel deploy`
- **Netlify** - Drag & drop the `dist/` folder
- **GitHub Pages** - Add a gh-pages branch
- **Any static hosting** - Upload the `dist/` folder

## License

MIT License - feel free to use this project for learning and personal projects.

## API Credit

User data is provided by the [FreeAPI](https://freeapi.app/) service.

---

**Built with ❤️ using React & Tailwind CSS**
