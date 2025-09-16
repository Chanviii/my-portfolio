import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2>Get In Touch</h2>
      <p>I'm always open to new opportunities. Let's connect!</p>
      <div className="contact-links">
        {/* Email link */}
        <a href="mailto:chanvimanwani04@gmail.com" target="_blank" rel="noopener noreferrer">
          Email Me
        </a>
        
        {/* LinkedIn link */}
        <a href="https://linkedin.com/in/chanvi-manwani-89b3292b1" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        
        {/* GitHub link */}
        <a href="https://github.com/Chanviii" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    </section>
  );
}

export default Contact;