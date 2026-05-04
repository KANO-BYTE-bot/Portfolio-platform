import React from 'react';
import Project from './Project';

const ProjectList = ({ projects }) => {
  return (
    <div className="project-list">
      {projects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        projects.map((project, index) => (
          <Project key={index} project={project} />
        ))
      )}
    </div>
  );
};

export default ProjectList;