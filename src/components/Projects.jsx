  import React, { useState } from "react";
  import { motion } from "framer-motion";
  import ProjectModal from "./ProjectModal";

  import fintraceImg from "../assets/images/fintrace.png";
  import collabCanvasImg from "../assets/images/collab-canvas.png";
  import dsaSearchImg from "../assets/images/dsa-search.png";
  import urlShortenerImg from "../assets/images/url-shortener.png";

  const Projects = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeProject, setActiveProject] = useState(null);

    const projects = [
      
      {
        key: "fintrace",
        title: "FinTrace",
        description:
          "A personal finance management app with budgeting, analytics, and secure authentication. Built with a local-first architecture and real-time cloud sync.",
        image: fintraceImg,
        tech: ["React", "Vite", "Convex", "Clerk", "Zustand"],
      },
      {
        key: "collabCanvas",
        title: "Collab Canvas",
        description:
          "A real-time collaborative whiteboard where multiple users draw together in shared rooms using WebSockets for live synchronization.",
        image: collabCanvasImg,
        tech: ["React", "Node.js", "Socket.IO", "Canvas API"],
      },
      {
        key: "dsaSearch",
        title: "DSA Search Engine",
        description:
          "An in-memory TF-IDF based search engine to quickly find relevant DSA problems across platforms like LeetCode and Codeforces.",
        image: dsaSearchImg,
        tech: ["Node.js", "JavaScript", "TF-IDF", "Express"],
      },
      {
        key: "urlShortener",
        title: "URL Shortener",
        description:
          "A MERN-based URL shortening service that generates short links and tracks click analytics in real time.",
        image: urlShortenerImg,
        tech: ["React", "Node.js", "Express", "MongoDB"],
      },
    ];

    const projectLinks = {
      fintrace: {
        codeUrl: "https://github.com/Zfocc31/FinTrace",
        liveUrl: "https://fin-trace-delta.vercel.app/",
      },
      collabCanvas: {
        codeUrl: "https://github.com/Zfocc31/collab-canvas",
        liveUrl: "https://collab-canvas-beta-taupe.vercel.app/",
      },
      dsaSearch: {
        codeUrl: "https://github.com/Zfocc31/dsa-search-engine",
        liveUrl: "https://dsa-search-engine-ddpt.onrender.com/",
      },
      urlShortener: {
        codeUrl: "https://github.com/Zfocc31/mern-url-shortener",
        liveUrl: "https://mern-url-shortener-steel.vercel.app/",
      },
    };

    return (
      <motion.section
        id="projects"
        className="mb-20 px-6 sm:px-12 md:px-20 lg:px-36"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-10 text-center">
          Projects
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.key}
              className="bg-secondary rounded-lg shadow-lg p-6 cursor-pointer"
              whileHover={{ scale: 1.03 }}
              onClick={() => {
                setActiveProject(project.key);
                setIsModalOpen(true);
              }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-40 object-cover rounded-md mb-4"
              />

              <h3 className="text-xl font-semibold text-light mb-2">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-sm px-3 py-1 rounded-full bg-[#2b2b2b] border border-gray-600 text-gray-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-primary underline">
                View Project
              </p>
            </motion.div>
          ))}
        </div>

        {activeProject && (
          <ProjectModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            codeUrl={projectLinks[activeProject]?.codeUrl}
            liveUrl={projectLinks[activeProject]?.liveUrl}
          />
        )}
      </motion.section>
    );
  };

  export default Projects;
