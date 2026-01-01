import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaPython,
  FaGithub,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiCplusplus,
  SiMysql,
  SiPostgresql,
  SiExpress,
  SiMongodb,
  SiPostman,
} from "react-icons/si";

const Skills = () => {
  const programmingSkills = [
    { name: "C++", icon: <SiCplusplus className="text-blue-400" /> },
    { name: "JavaScript", icon: <FaJsSquare className="text-yellow-500" /> },
    { name: "Python", icon: <FaPython className="text-green-500" /> },
    { name: "React.js", icon: <FaReact className="text-blue-400" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
    { name: "Express.js", icon: <SiExpress className="text-gray-300" /> },
    { name: "HTML", icon: <FaHtml5 className="text-red-500" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400" /> },
    { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-600" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
    { name: "SQL", icon: <SiMysql className="text-blue-700" /> },
  ];

  const toolSkills = [
    { name: "Git", icon: <FaGitAlt className="text-orange-400" /> },
    { name: "GitHub", icon: <FaGithub className="text-gray-100" /> },
    { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
  ];

  return (
    <section
      id="skills"
      className="py-16 px-6 sm:px-12 md:px-20 lg:px-36 relative overflow-hidden"
    >
      <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-8 text-center">
        Skills
      </h2>

      <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-6 mt-12 text-center">
        Programming & Frameworks
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {programmingSkills.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col items-center justify-center p-4 bg-secondary rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <div className="text-4xl mb-4">{skill.icon}</div>
            <p className="text-lg font-semibold text-light">{skill.name}</p>
          </div>
        ))}
      </div>

      <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-6 mt-16 text-center">
        Tools
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {toolSkills.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col items-center justify-center p-4 bg-secondary rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <div className="text-4xl mb-4">{skill.icon}</div>
            <p className="text-lg font-semibold text-light">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
