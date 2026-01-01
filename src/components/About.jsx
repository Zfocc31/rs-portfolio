import React from "react";
import { motion } from "framer-motion";
// import profileImg from "../assets/images/profile2.png";

const About = () => {
  return (
    <motion.section
      id="about"
      className="px-6 sm:px-12 md:px-20 lg:px-36 sm:mt-5"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="flex flex-col md:flex-row items-center md:items-start text-light p-6 bg-secondary rounded-lg shadow-lg mt-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
      >
        {/* Image Section (optional – add your own image later) */}
        {/*
        <motion.div
          className="flex justify-center md:justify-start mb-8 md:mb-0 md:mr-16"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="relative w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-lg shadow-lg">
            <img
              src={profileImg}
              alt="Profile picture"
              className="w-full h-full rounded-lg object-cover border-4 border-primary shadow-md"
            />
            <div className="absolute top-0 left-0 w-full h-full border-4 border-primary rounded-lg opacity-50 blur-md animate-pulse"></div>
          </div>
        </motion.div>
        */}

        {/* Text Section */}
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4 mt-3">
            About Me
          </h2>

          <p className="text-sm sm:text-xl leading-relaxed mt-4 text-light">
            {/* Mobile version */}
            <span className="block md:hidden">
              Graduate from IIT Kharagpur and a full-stack developer focused on
              building clean, responsive web applications. Currently working as
              a Business Analyst while actively developing real-world software
              projects.
            </span>

            {/* Desktop version */}
            <span className="hidden md:block">
              I’m a graduate from IIT Kharagpur with a strong foundation in
              problem solving, analytical thinking, and systems-based reasoning.
              Currently, I work as a Business Analyst at a management consulting
              firm, where I collaborate with cross-functional teams, work with
              data-driven insights, and contribute to solving complex business
              problems.
              <br />
              <br />
              Alongside my professional role, I actively build software
              projects, focusing on full-stack web development. I enjoy working
              across the stack — from crafting responsive user interfaces to
              designing backend APIs and managing data flows.
              <br />
              <br />
              I’ve built projects like a URL Shortener, a real-time
              Collaborative Whiteboard, and a DSA Search Engine, where I focused
              on clean architecture, performance, and practical problem
              solving. My primary tools include React, JavaScript, Node.js,
              Express, and databases like MongoDB and PostgreSQL.
            </span>
          </p>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default About;
