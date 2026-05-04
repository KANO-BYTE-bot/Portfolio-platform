# Portfolio Platform

A modern, responsive Single Page Application (SPA) built with React for showcasing creative work. This platform allows users to display their projects and dynamically add new ones through an intuitive interface.

## Features

- **Project Showcase**: Display a list of projects with titles, descriptions, technologies used, and links
- **Dynamic Project Addition**: Add new projects through a user-friendly form
- **Search Functionality**: Filter projects by title, description, or technologies
- **Responsive Design**: Optimized for desktop and mobile devices
- **Local Storage**: Projects persist between browser sessions
- **Modern UI**: Clean, professional design with hover effects and smooth transitions

## Technologies Used

- **React 19**: Latest version of React with modern hooks and features
- **Vite**: Fast build tool and development server
- **CSS**: Custom styling with CSS variables for theming
- **Local Storage API**: For data persistence
- **ESLint**: Code linting and formatting

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd portfolio-platform
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5174`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── Project.jsx          # Individual project display component
│   ├── ProjectForm.jsx      # Form for adding new projects
│   ├── ProjectList.jsx      # Container for displaying multiple projects
│   └── SearchBar.jsx        # Search input component
├── App.jsx                  # Main application component
├── App.css                  # Application styles
├── index.css                # Global styles and CSS variables
└── main.jsx                 # Application entry point
```

## Component Architecture

### App.jsx
The main component that manages the application state and coordinates between child components.

**State Management:**
- `projects`: Array of all projects
- `filteredProjects`: Array of projects filtered by search query

**Key Functions:**
- `handleAddProject`: Adds a new project to the state
- `handleSearch`: Filters projects based on search input

### Project.jsx
Displays individual project information in a card format.

**Props:**
- `project`: Object containing project details (title, description, technologies, link)

### ProjectForm.jsx
Form component for adding new projects.

**Features:**
- Input validation for required fields
- Form reset after successful submission
- Accessible form elements

### ProjectList.jsx
Container component that renders a list of Project components.

**Props:**
- `projects`: Array of project objects to display

### SearchBar.jsx
Search input component for filtering projects.

**Props:**
- `onSearch`: Callback function to handle search input changes

## Styling

The application uses CSS custom properties (variables) for consistent theming:

- `--text`: Primary text color
- `--text-h`: Heading text color
- `--bg`: Background color
- `--border`: Border color
- `--accent`: Accent color for buttons and links
- `--shadow`: Box shadow for cards

The design is responsive with breakpoints for mobile devices.

## Data Persistence

Projects are stored in the browser's localStorage, allowing data to persist between sessions. The application loads existing projects on startup and saves changes automatically.

## Browser Support

- Modern browsers with ES6+ support
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- Styled with modern CSS
- Icons from [Vite documentation](https://vitejs.dev/)
