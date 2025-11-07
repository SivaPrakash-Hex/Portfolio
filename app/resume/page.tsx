import React from 'react';

const ResumePage = () => {
  const summary = "I’m an aspiring software developer passionate about building intelligent and user-centric applications that blend AI, APIs, and modern web technologies. With hands-on experience in Java, JavaScript, React, and API integration, I specialize in creating interactive and real-time digital experiences. I love exploring AI prompting, automation, and creative problem-solving through code. My goal is to design smart, efficient, and scalable solutions that bridge innovation with real-world impact.";

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-4">My Resume</h1>
      
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Summary</h2>
        <p className="text-lg">{summary}</p>
      </div>
      
      <div className="mb-8">
        <a 
          href="/assets/Siva_Prakash.pdf" 
          download="Siva_Prakash_Resume.pdf"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Download Resume
        </a>
      </div>
      
      <div>
        <h2 className="text-2xl font-semibold mb-2">Preview</h2>
        <iframe 
          src="/assets/Siva_Prakash.pdf" 
          width="100%" 
          height="600px" 
          title="Siva Prakash Resume"
        />
      </div>
    </div>
  );
};

export default ResumePage;
