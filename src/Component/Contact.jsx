import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const [username, setUsername] = useState("");
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState("white");

  useEffect(() => {
    // Apply color to the body when backgroundColor changes
    document.body.style.backgroundColor = backgroundColor;
  }, [backgroundColor]);

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Form Submitted:", { username, contact });
    setSubmitted(true);
    setBackgroundColor("yellowgreen"); // 🎨 Change background
  };

  const navigate = useNavigate();

  const handleViewProjects = () => {
    navigate("/Project");
  };
  const handleclick = () => {
    navigate("/");
  };

  return (
    <div className=" main-box d-flex flex-column align-items-center justify-content-center border border-dark p-5 m-5 rounded-4 shadow-lg">
      <form onSubmit={handleSubmit} className="w-100">
        <div className="mb-3">
          <label htmlFor="username" className="form-label fw-semibold">
            Username:
          </label>
          <input
            type="text"
            id="username"
            className="form-control"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="contact" className="form-label fw-semibold">
            Contact:
          </label>
          <input
            type="text"
            id="contact"
            className="form-control"
            placeholder="Enter your contact"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit
        </button>

        {submitted && (
          <p className="mt-4 text-center text-success fw-bold">
            Thank you, <strong>{username}</strong>! We received your contact
            number.
          </p>
        )}
      </form>
      <div className=" d-flex flex-wrap justify-content-space-between align-items-center gap-5 py-3">
        <button
          className="btn btn-primary btn-lg me-3"
          onClick={handleViewProjects}
        >
          Project
        </button>
        <button className="btn btn-primary btn-lg me-3" onClick={handleclick}>
          home
        </button>
      </div>
    </div>
  );
}

export default Contact;
