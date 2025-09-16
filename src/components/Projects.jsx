import React from 'react';
import './Projects.css';

const projectsData = [
  {
    title: 'AI Resume Screener',
    description: 'A resume screening app built with Python and Streamlit that uses BERT and cosine similarity to rank up to 10 PDF resumes at once. It reduces manual effort and provides instant scoring in under 5 seconds per resume.',
    link: 'https://github.com/Chanviii/Smart-hire', // Replace with your actual repo link
  },
  {
    title: 'AI Chatbot',
    description: 'A front-end chatbot created with HTML, CSS, and JavaScript, powered by the Gemini 1.5 Flash API. It supports both text and image input with real-time responses in about 1 second and features stable scroll syncing and prompt rendering].',
    link: 'https://github.com/Chanviii/NaviraAI', // Replace with your actual repo link
  },
  {
    title: 'Face Recognition Attendance System',
    description: 'A real-time attendance tool built using Python, OpenCV, and the face_recognition library. The system logs recognized faces to timestamped CSV files based on live webcam input and achieves accurate identification for 2+ known faces with a response time under 2 seconds.',
    link: 'https://github.com/Chanviii/Face_recognition_attendancesystem', // Replace with your actual repo link
    
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-links">
                <a href={project.link} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;