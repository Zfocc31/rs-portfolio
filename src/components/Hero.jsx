import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import profileImg from "../assets/images/profile.jpg";
import {
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Hero = () => {
  const textToType = "Hello, I'm Rahul Sinha";
  const typingSpeed = 100;
  const resetDelay = 2000;

  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  /* Typing effect */
  useEffect(() => {
    let timeout;
    if (currentIndex < textToType.length) {
      timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + textToType[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, typingSpeed);
    } else {
      timeout = setTimeout(() => {
        setDisplayedText("");
        setCurrentIndex(0);
      }, resetDelay);
    }
    return () => clearTimeout(timeout);
  }, [currentIndex]);

  /* Mouse movement effect */
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      className="relative h-screen overflow-hidden flex flex-col-reverse md:flex-row items-center justify-between px-6 sm:px-12 md:px-20 lg:px-36"
    >
      {/* 🔵 Floating bubbles */}
      <div
        className="bubble bubble-1"
        style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)` }}
      />
      <div
        className="bubble bubble-2"
        style={{ transform: `translate(${-mousePos.x}px, ${mousePos.y}px)` }}
      />
      <div
        className="bubble bubble-3"
        style={{ transform: `translate(${mousePos.x}px, ${-mousePos.y}px)` }}
      />
      <div
        className="bubble bubble-4"
        style={{ transform: `translate(${-mousePos.x}px, ${-mousePos.y}px)` }}
      />

      {/* Left Section */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="flex-1 text-center md:text-left z-10"
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white">
          <span className="text-primary">{displayedText}</span>
          <span className="text-primary blinking-cursor">|</span>
        </h1>

        <h2 className="text-lg sm:text-xl md:text-2xl text-light mt-4 font-semibold">
          Full-Stack Developer · Business Analyst
        </h2>

        <p className="mt-6 text-light text-base sm:text-lg md:text-xl max-w-lg leading-relaxed">
          Graduate from IIT Kharagpur with a strong foundation in problem solving.
          Currently working as a Business Analyst while building full-stack web
          applications and real-world software projects.
        </p>

        <div className="mt-10 space-y-4">
          <div className="flex space-x-6">
            <a
              href="https://www.linkedin.com/in/rahul-sinha-r26"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="text-primary text-3xl hover:scale-110 transition" />
            </a>
            <a
              href="https://github.com/Zfocc31"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="text-primary text-3xl hover:scale-110 transition" />
            </a>
            <a href="mailto:rahul.sinha.iitkgp.work@gmail.com">
              <FaEnvelope className="text-primary text-3xl hover:scale-110 transition" />
            </a>
          </div>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 bg-primary text-dark px-5 py-2 rounded-md shadow-md hover:bg-light transition"
          >
            <FaDownload />
            Download Resume
          </a>
        </div>
      </motion.div>

      {/* Right Section */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="flex-1 flex justify-center items-center z-10"
      >
        <div className="relative w-72 h-72 md:w-96 md:h-96">
          <div className="absolute inset-0 border-[14px] border-primary rounded-full blur-lg animate-pulse"></div>
          <img
            src={profileImg}
            alt="Rahul Sinha"
            className="w-full h-full rounded-full border-[14px] border-primary object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
