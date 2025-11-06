# ⭐ Star Wars Explorer ⭐

A beautiful, interactive Star Wars universe explorer built with React, Redux Toolkit, Ant Design, and Framer Motion. This portfolio project showcases modern web development techniques with stunning animations and a sleek dark theme.

![Star Wars Explorer](https://img.shields.io/badge/Star%20Wars-Explorer-FFD700?style=for-the-badge&logo=star-wars&logoColor=black)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Ant Design](https://img.shields.io/badge/Ant%20Design-Latest-0170FE?style=for-the-badge&logo=ant-design&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-Latest-0055FF?style=for-the-badge&logo=framer&logoColor=white)

## ✨ Features

### 🎨 Beautiful UI/UX

- **Dark Star Wars Theme**: Immersive dark design with golden accents
- **Animated Star Field**: Dynamic background with twinkling stars
- **Smooth Animations**: Powered by Framer Motion for fluid interactions
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### 🚀 Core Functionality

- **Search the Galaxy**: Explore Star Wars characters, planets, vehicles, and more
- **Smart Filtering**: Filter results by different categories
- **Favorites System**: Save and manage your favorite Star Wars entities
- **Detailed Views**: Rich information display with beautiful cards
- **Infinite Scrolling**: Smooth loading of search results

### 🎯 Technical Highlights

- **Modern React**: Hooks, functional components, and latest React patterns
- **State Management**: Redux Toolkit with Redux Observable for side effects
- **Performance**: React Virtuoso for efficient large list rendering
- **Design System**: Ant Design components with custom theming
- **Animations**: Framer Motion for engaging user interactions
- **TypeScript Ready**: Structured codebase ready for TypeScript migration

## 🛠️ Technologies Used

### Frontend Framework

- **React 18.3.1** - Modern React with hooks and concurrent features
- **Vite** - Fast build tool and development server

### UI & Design

- **Ant Design** - Enterprise-class UI design language
- **Material-UI** - React components implementing Google's Material Design
- **Framer Motion** - Production-ready motion library for React
- **Custom CSS** - Star Wars-themed styling with animations

### State Management

- **Redux Toolkit** - Modern Redux with simplified API
- **Redux Observable** - RxJS-based middleware for handling async actions
- **React Redux** - Official React bindings for Redux

### Performance & Optimization

- **React Virtuoso** - Efficient virtualization for large lists
- **Code Splitting** - Optimized bundle loading

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/star-wars-explorer.git
   cd star-wars-explorer
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the application

### Build for Production

```bash
npm run build
npm run preview
```

## 🎮 How to Use

1. **Search**: Select a category (people, planets, vehicles, etc.) and optionally add a search term
2. **Explore**: Click on any result in the sidebar to view detailed information
3. **Favorite**: Click the heart icon to add items to your favorites
4. **Toggle Views**: Use the "Show Favorites" switch to browse your saved items

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── header/         # Search header with filters
│   ├── sidebar/        # Results list with virtualization
│   ├── main/           # Detail view panel
│   ├── footer/         # Portfolio footer
│   └── snackbar/       # Notifications
├── models/             # Redux slices and state management
│   ├── search-results/ # Search functionality
│   ├── favorites/      # Favorites management
│   └── snackbar/       # Notification system
├── store/              # Redux store configuration
├── library/            # Utility functions and HOCs
└── styles/             # Component styling
```

## 🎨 Design System

### Color Palette

- **Primary Gold**: `#FFD700` - Star Wars signature color
- **Secondary Orange**: `#FFA500` - Accent and gradients
- **Background Dark**: `#0a0a0a` - Deep space background
- **Surface Dark**: `#1a1a1a` - Card and component backgrounds
- **Text Light**: `#ffffff` - Primary text color

### Typography

- **Headers**: Orbitron (Futuristic, space-themed)
- **Body**: Exo 2 (Clean, readable)

### Animations

- **Page Load**: Fade in with stagger effects
- **Component Entry**: Slide animations from different directions
- **Interactions**: Scale and glow effects on hover
- **Background**: Animated star field with twinkling effect

## 🔧 Customization

### Theming

The app uses Ant Design's ConfigProvider for consistent theming. Modify the theme in `src/App.jsx`:

```jsx
theme={{
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: '#FFD700',
    colorBgContainer: '#0a0a0a',
    // ... other tokens
  },
}}
```

### Animations

Framer Motion animations can be customized in each component. Example:

```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  {/* Content */}
</motion.div>
```

## 📱 Responsive Design

The application is fully responsive with breakpoints:

- **Mobile**: < 768px - Stacked layout
- **Tablet**: 768px - 1024px - Partial sidebar
- **Desktop**: > 1024px - Full three-column layout

## 🌟 Portfolio Highlights

This project demonstrates:

- **Modern React Development**: Latest patterns and best practices
- **State Management**: Complex state with Redux Toolkit
- **UI/UX Design**: Beautiful, animated interfaces
- **Performance Optimization**: Virtual scrolling and efficient rendering
- **Code Organization**: Clean, maintainable architecture
- **Responsive Design**: Works seamlessly across devices

## 📈 Performance Features

- **Virtual Scrolling**: Handles thousands of items efficiently
- **Code Splitting**: Lazy loading for optimal bundle size
- **Memoization**: Optimized re-renders with React.memo
- **Debounced Search**: Efficient API calls
- **Image Optimization**: Efficient asset loading

## 🤝 Contributing

Feel free to contribute to this project! Whether it's:

- 🐛 Bug fixes
- ✨ New features
- 📝 Documentation improvements
- 🎨 Design enhancements

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Star Wars API (SWAPI)** - For providing the galaxy data
- **Ant Design Team** - For the amazing component library
- **Framer Motion** - For the beautiful animation library
- **React Team** - For the incredible framework

---

**May the Force be with you!** ⭐

_Built with ❤️ for the portfolio_
