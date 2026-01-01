// src/components/Footer.jsx
import React from "react";
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import ContactForm from "./ContactForm";

const Footer = () => {
  return (
    <footer
      className="bg-gradient-to-r from-dark via-secondary to-dark text-light py-12 px-6 sm:px-12 md:px-20 lg:px-36"
      id="footer"
    >
      <div className="max-w-6xl mx-auto">
        {/* Social Media Section */}
        <div className="flex flex-col items-center mb-12 animate-fadeIn">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-8 text-center">
            Connect With Me
          </h2>
          <div className="flex space-x-8">
            <a
              href="https://www.linkedin.com/in/rahul-sinha-r26"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary text-3xl transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="hover:shadow-glow transition-shadow duration-300" />
            </a>

            <a
              href="https://github.com/Zfocc31"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary text-3xl transition-colors duration-300"
              aria-label="GitHub"
            >
              <FaGithub className="hover:shadow-glow transition-shadow duration-300" />
            </a>

            <a
              href="mailto:rahul.sinha.iitkgp.work@gmail.com"
              className="text-primary text-3xl transition-colors duration-300"
              aria-label="Email"
            >
              <FaEnvelope className="hover:shadow-glow transition-shadow duration-300" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-secondary mb-12" />

        {/* Contact and Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="animate-fadeIn">
            <h3 className="text-2xl font-semibold text-primary mb-6">
              Contact
            </h3>
            <ul className="space-y-6">
              <li className="flex items-center">
                <FaEnvelope className="text-primary text-xl mr-4" />
                <a
                  href="mailto:rahul.sinha.iitkgp.work@gmail.com"
                  className="hover:text-secondary transition-colors duration-300 text-lg"
                >
                  rahul.sinha.iitkgp.work@gmail.com
                </a>
              </li>

              <li className="flex items-center">
                <FaMapMarkerAlt className="text-primary text-xl mr-4" />
                <span className="text-lg">Hyderabad, India</span>
              </li>
            </ul>
          </div>

          {/* Additional Information and Contact Form */}
          <div className="animate-fadeIn">
            <h3 className="text-2xl font-semibold text-primary mb-6">
              Get in Touch
            </h3>
            <p className="text-lg mb-4">
              I’m open to full-time software engineering roles and collaborative
              projects. Feel free to reach out using the form below — I’d be
              happy to connect.
            </p>

            {/* Contact Form */}
            <ContactForm />
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 border-t border-secondary pt-6 animate-fadeIn">
          <p className="text-center text-light text-sm">
            &copy; {new Date().getFullYear()} Rahul Sinha. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
