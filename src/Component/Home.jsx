import React from "react";
import { NavLink } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Home() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark ">
        <div className="container-fluid">
          <NavLink className="navbar-brand fw-bold" to="/">
            Arbaj Khan
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <div className="navbar-nav ms-auto">
              <NavLink className="nav-link fw-semibold" to="/About">
                About
              </NavLink>
              <NavLink className="nav-link fw-semibold" to="/Project">
                Projects
              </NavLink>
              <NavLink className="nav-link fw-semibold" to="/Contact">
                Contact
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
      {/* this is for github and netlify link */}
      <div
        className=" d-flex flex-wrap justify-content-between align-items-center
"
      >
        <div>
          <p>
            <a href="https://app.netlify.com/teams/manage-documnetry/projects">
              Netlify Account
            </a>
          </p>
        </div>

        <div>
          <p>
            <a href="https://github.com/mdehsanks"> Git Hub Account</a>
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <div
        className="d-flex align-items-center justify-content-center text-center text-white "
        style={{
          backgroundImage: 'url("/images/background.jpg")', // your image in public/images/
          height: "100vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          color: "black",
        }}
      >
        <div
          className="p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.5)", borderRadius: "15px" }}
        >
          <h1 className="display-4 fw-bold mb-3">Hi, I’m Arbaj Khan</h1>
          <p className="lead mb-4">
            Passionate Full Stack Developer | MERN Stack | Building modern and
            responsive web applications
          </p>
          <div className=" d-flex align-items-center justify-content-center text-center text-white ">
            <NavLink className="btn btn-primary btn-lg me-3" to="/Project">
              View Projects
            </NavLink>
            <NavLink className="btn btn-primary btn-lg me-3" to="/Contact">
              Contact Me
            </NavLink>
            <NavLink className="btn btn-primary btn-lg me-3" to="/About">
              About
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
