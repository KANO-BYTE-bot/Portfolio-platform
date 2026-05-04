import React, { useState } from 'react';

const ProjectForm = ({ onAddProject }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '',
    link: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title && formData.description) {
      onAddProject(formData);
      setFormData({
        title: '',
        description: '',
        technologies: '',
        link: ''
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="project-form">
      <h2>Add Project</h2>
      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label>Technologies</label>
        <input
          type="text"
          name="technologies"
          value={formData.technologies}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <label>Link</label>
        <input
          type="url"
          name="link"
          value={formData.link}
          onChange={handleChange}
        />
      </div>
      <button type="submit">Add</button>
    </form>
  );
};

export default ProjectForm;