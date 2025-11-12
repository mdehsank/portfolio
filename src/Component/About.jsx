import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function About() {
  const navigate = useNavigate();

  const handleViewProjects = () => {
    navigate("/Project");
  };
  const handleclick = () => {
    navigate("/");
  };
  const handleChange = () => {
    navigate("/Contact");
  };

  return (
    <div className="container my-5 py-5">
      <div className="row align-items-center">
        {/* Profile Image Section */}
        <div className="col-md-5 text-center mb-4 mb-md-2">
          <img
            src="image.png"
            alt="Arbaj Khan"
            className="img-fluid rounded-circle  shadow-lg 
          about-img"
          />
        </div>

        {/* Text Section */}
        <div className="col-md-7">
          <h2 className="fw-bold text-primary mb-3">Hi, I’m Arbaj Khan 👋</h2>
          <h5 className="text-secondary mb-4">
            A Passionate{" "}
            <span className="text-success fw-semibold">
              Full Stack Developer
            </span>
          </h5>

          <p className="fs-5 text-muted mb-3">
            I design and build modern, scalable, and user-friendly web
            applications using the <strong>MERN stack</strong> — MongoDB,
            Express.js, React, and Node.js. My goal is to craft digital
            experiences that are not only functional but also visually engaging
            and smooth to use.
          </p>

          <p className="fs-5 text-muted mb-4">
            I love solving real-world problems through technology, writing clean
            code, and creating elegant UI/UX designs. I'm constantly learning
            new tools and frameworks to keep up with evolving web trends.
          </p>

          <div className="d-flex gap-3">
            <button
              className="btn btn-primary px-4 fw-semibold shadow-sm btn-hove"
              onClick={handleclick}
            >
              Let’s turn home 🚀
            </button>

            <button
              className="btn btn-outline-success px-4 fw-semibold shadow-sm btn-hover"
              onClick={handleViewProjects}
            >
              View Projects 💻
            </button>
            <button
              className="btn btn-primary px-4 fw-semibold shadow-sm btn-hove"
              onClick={handleChange}
            >
              Let’s Connect 🚀
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
