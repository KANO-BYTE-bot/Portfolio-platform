import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Portfolio Platform App', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  test('renders the main heading', () => {
    render(<App />);
    const headingElement = screen.getByText(/Portfolio Platform/i);
    expect(headingElement).toBeInTheDocument();
  });

  test('displays sample projects on initial load', async () => {
    render(<App />);
    
    // Wait for sample projects to load
    await waitFor(() => {
      expect(screen.getByText('E-commerce Website')).toBeInTheDocument();
    });
    
    expect(screen.getByText('Weather App')).toBeInTheDocument();
    expect(screen.getByText('Task Management Tool')).toBeInTheDocument();
  });

  test('allows adding a new project', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Fill out the form
    await user.type(screen.getByPlaceholderText(/Project Title/i), 'New Test Project');
    await user.type(screen.getByPlaceholderText(/Project Description/i), 'A test project description');
    await user.type(screen.getByPlaceholderText(/Technologies Used/i), 'React, Jest');
    await user.type(screen.getByPlaceholderText(/Project Link/i), 'https://example.com/test');

    // Submit the form
    await user.click(screen.getByRole('button', { name: /Add Project/i }));

    // Check if the new project appears
    await waitFor(() => {
      expect(screen.getByText('New Test Project')).toBeInTheDocument();
    });
  });

  test('filters projects based on search query', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Wait for projects to load
    await waitFor(() => {
      expect(screen.getByText('E-commerce Website')).toBeInTheDocument();
    });

    // Search for "Weather"
    const searchInput = screen.getByPlaceholderText(/Search projects/i);
    await user.type(searchInput, 'Weather');

    // Check that only weather app is visible
    expect(screen.getByText('Weather App')).toBeInTheDocument();
    expect(screen.queryByText('E-commerce Website')).not.toBeInTheDocument();
    expect(screen.queryByText('Task Management Tool')).not.toBeInTheDocument();
  });

  test('shows no projects message when search yields no results', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Wait for projects to load
    await waitFor(() => {
      expect(screen.getByText('E-commerce Website')).toBeInTheDocument();
    });

    // Search for something that doesn't exist
    const searchInput = screen.getByPlaceholderText(/Search projects/i);
    await user.type(searchInput, 'Nonexistent Project');

    // Check for no projects message
    expect(screen.getByText('No projects found.')).toBeInTheDocument();
  });
});