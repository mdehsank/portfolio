import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Project() {
  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold text-primary mb-5">🚀 My Projects</h2>

      <div className="row gy-4">
        <div className="col-md-4">
          <div className="card border-primary shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-success fw-bold">
                🍽️ Recipe API Fetching App
              </h5>
              <p className="card-text text-muted">
                A React project that fetches live recipes using APIs and
                displays them in an interactive layout.
              </p>
              <p className="text-secondary small">
                Tech: React, API, Bootstrap
              </p>
              <button className="btn btn-outline-primary btn-sm">
                View Project
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-primary shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-success fw-bold">
                🏗️ Construction Website
              </h5>
              <p className="card-text text-muted">
                A responsive construction company website showcasing services,
                projects, and contact form.
              </p>
              <p className="text-secondary small">
                Tech: HTML, CSS, JS, Bootstrap
              </p>
              <button className="btn btn-outline-primary btn-sm">
                <a href="https://mdehsank.github.io/khan-construction/">
                  View Project
                </a>
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-primary shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-success fw-bold">
                🌐 Full Stack MERN Website
              </h5>
              <p className="card-text text-muted">
                A complete full-stack MERN website with backend APIs and
                database integration.
              </p>
              <p className="text-secondary small">
                Tech: MongoDB, Express, React, Node.js
              </p>
              <button className="btn btn-outline-primary btn-sm">
                View Project
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-primary shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-success fw-bold">
                🎮 Tic-Tac-Toe Game
              </h5>
              <p className="card-text text-muted">
                A fun two-player game built using HTML, CSS, JS, and React.
              </p>
              <p className="text-secondary small">Tech: React, JS, Bootstrap</p>
              <a href=" https://mdehsank.github.io/Tic-Tac-Toe//">
                View Project
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-primary shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-success fw-bold">
                🧮 Calculator App
              </h5>
              <p className="card-text text-muted">
                A stylish and simple calculator built using React and Bootstrap.
              </p>
              <p className="text-secondary small">Tech: React, JS, Bootstrap</p>
              <button className="btn btn-outline-primary btn-sm">
                <a href="https://calcy-pro.netlify.app/">View Project</a>
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-primary shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-success fw-bold">
                📝full stack website
              </h5>
              <p className="  text-muted">
                A task manager app allowing users to add, edit, and delete
                tasks.
              </p>
              <p className="text-secondary small">
                Tech: React, Express, Node.js
              </p>
              <button className="btn btn-outline-primary btn-sm">
                <a href="https://web-createion.netlify.app/">View Project</a>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Project;
