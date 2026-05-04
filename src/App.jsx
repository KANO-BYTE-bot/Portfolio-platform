import React, { useState, useEffect } from 'react';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);

  // Load projects from localStorage on mount
  useEffect(() => {
    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      const parsedProjects = JSON.parse(savedProjects);
      setProjects(parsedProjects);
      setFilteredProjects(parsedProjects);
    } else {
      // Add some sample projects if none exist
      const sampleProjects = [
        {
          title: 'E-commerce Website',
          description: 'A modern e-commerce platform built with React and Node.js, featuring user authentication, payment integration, and responsive design.',
          technologies: 'React, Node.js, MongoDB, Stripe',
          link: 'https://example.com/ecommerce'
        },
        {
          title: 'Weather App',
          description: 'A sleek weather application that provides real-time weather data and forecasts using OpenWeatherMap API.',
          technologies: 'React, JavaScript, CSS, API Integration',
          link: 'https://example.com/weather'
        },
        {
          title: 'Task Management Tool',
          description: 'A collaborative task management application with drag-and-drop functionality, team collaboration features, and progress tracking.',
          technologies: 'React, Firebase, Material-UI',
          link: 'https://example.com/tasks'
        }
      ];
      setProjects(sampleProjects);
      setFilteredProjects(sampleProjects);
    }
  }, []);

  // Save projects to localStorage whenever projects change
  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects));
    setFilteredProjects(projects);
  }, [projects]);

  const handleAddProject = (newProject) => {
    setProjects(prev => [...prev, newProject]);
  };

  const handleSearch = (query) => {
    if (query.trim() === '') {
      setFilteredProjects(projects);
    } else {
      const filtered = projects.filter(project =>
        project.title.toLowerCase().includes(query.toLowerCase()) ||
        project.description.toLowerCase().includes(query.toLowerCase()) ||
        project.technologies.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredProjects(filtered);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Portfolio Platform</h1>
        <p>Showcase your creative work</p>
      </header>

      <main>
        <section className="search-section">
          <SearchBar onSearch={handleSearch} />
        </section>

        <section className="projects-section">
          <ProjectList projects={filteredProjects} />
        </section>

        <section className="form-section">
          <ProjectForm onAddProject={handleAddProject} />
        </section>
      </main>
    </div>
  );
}

export default App;
