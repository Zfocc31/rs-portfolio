import React, { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });

  const [status, setStatus] = useState({
    loading: false,
    success: null,
    error: null,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // ✅ Always reset on page load
  useEffect(() => {
    setIsSubmitted(false);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, error: null });

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const data = {
      from_name: formData.from_name,
      from_email: formData.from_email,
      message: formData.message,
      current_year: new Date().getFullYear(),
    };

    emailjs.send(serviceID, templateID, data, publicKey).then(
      () => {
        setStatus({
          loading: false,
          success: "Message sent successfully!",
          error: null,
        });

        setFormData({
          from_name: "",
          from_email: "",
          message: "",
        });

        setIsSubmitted(true);
      },
      () => {
        setStatus({
          loading: false,
          success: null,
          error: "Failed to send message. Please try again later.",
        });
      }
    );
  };

  return (
    <div>
      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-lg font-medium mb-1">Name</label>
            <input
              type="text"
              name="from_name"
              value={formData.from_name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-md bg-secondary text-light focus:ring-2 focus:ring-primary"
              placeholder="Your Name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-lg font-medium mb-1">Email</label>
            <input
              type="email"
              name="from_email"
              value={formData.from_email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-md bg-secondary text-light focus:ring-2 focus:ring-primary"
              placeholder="Your Email"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-lg font-medium mb-1">Message</label>
            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-md bg-secondary text-light focus:ring-2 focus:ring-primary"
              placeholder="Your Message"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={status.loading}
            className="w-full px-4 py-2 rounded-md bg-primary text-dark font-semibold hover:bg-secondary transition"
          >
            {status.loading ? "Sending..." : "Send Message"}
          </button>

          {status.error && (
            <p className="text-red-500 text-center">{status.error}</p>
          )}
        </form>
      ) : (
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-primary mb-4">
            Thank You!
          </h2>
          <p className="text-light">
            Thanks for reaching out — your message has been received. I’ll get
            back to you as soon as possible.
          </p>
        </div>
      )}
    </div>
  );
};

export default ContactForm;
