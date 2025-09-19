# React Router Project

A modern Single Page Application (SPA) built with React Router, demonstrating various routing features and API integration.

![Project Preview](./public/preview.png)

## ✨ Features

- **Dynamic Routing**: Multiple page navigation without page refresh
- **Nested Routes**: Hierarchical route structure with layout component
- **Dynamic Parameters**: URL parameters for user profiles
- **API Integration**: GitHub API integration with data loading
- **Modern UI**: Clean interface with Tailwind CSS
- **Loader Functions**: Route-specific data loading
- **Responsive Design**: Mobile-friendly layout

## 🛠️ Built With

- [React](https://reactjs.org/) - Frontend library
- [React Router v6](https://reactrouter.com/) - Routing
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Vite](https://vitejs.dev/) - Build tool
- [GitHub API](https://api.github.com/) - Data fetching

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. Clone the repository
```bash
git clone https://github.com/Aabhas2/react-router-proj.git
```

2. Navigate to project directory
```bash
cd react-router-proj
```

3. Install dependencies
```bash
npm install
```

4. Start the development server
```bash
npm run dev
```

5. Open your browser and visit `http://localhost:5173`

## 📱 Available Routes

- `/` - Home page
- `/about` - About page
- `/contact` - Contact page
- `/user/:userid` - Dynamic user profile page
- `/github` - GitHub profile information

## 📁 Project Structure

```
src/
├── components/
│   ├── About/
│   │   └── About.jsx
│   ├── Contact/
│   │   └── Contact.jsx
│   ├── Github/
│   │   └── Github.jsx
│   ├── Home/
│   │   └── Home.jsx
│   └── User/
│       └── User.jsx
├── Layout.jsx
└── main.jsx
```

## 🔑 Key Components

### Layout Component
- Main layout wrapper
- Handles header and footer
- Contains outlet for nested routes

### Github Component
- Fetches and displays GitHub profile data
- Uses loader function for data fetching
- Displays follower count and avatar

### User Component
- Demonstrates dynamic route parameters
- Shows user-specific information
- URL pattern: `/user/:userid`

## 🌟 Features in Detail

### Route Configuration
```jsx
<Route path="/" element={<Layout />}>
  <Route path="" element={<Home />} />
  <Route path="about" element={<About />} />
  <Route path="contact" element={<Contact />} />
  <Route path="user/:userid" element={<User />} />
  <Route loader={githubInfoLoader} path="github" element={<Github />} />
</Route>
```

### Data Loading
- Route-specific data loading with `loader` functions
- Async data fetching for GitHub profile
- Clean separation of concerns

## 📱 Responsive Design

- Mobile-first approach
- Flexible layouts
- Responsive navigation
- Adaptive content display

## License

This project is open source and available under the MIT License.

---
Created by [Aabhas2](https://github.com/Aabhas2)

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
