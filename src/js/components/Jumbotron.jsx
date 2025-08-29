import React from "react";
import "./Jumbotron.css"; 

const Jumbotron = () => {
  return (
    <div className="jumbotron-image d-flex align-items-center text-white">
      <div className="container text-center">
        <h1 className="display-4 fw-bold">You're On Board!</h1>
        <p className="lead">Plan your next adventure today</p>

        <div className="d-flex justify-content-center gap-2 flex-wrap mt-4">
          <button className="btn btn-light btn-lg">Let's start!</button>
          <input
            type="search"
            className="form-control form-control-lg"
            placeholder="Szukaj miejsca..."
            style={{ maxWidth: "300px" }}
          />
        </div>
      </div>
    </div>
  );
};

export default Jumbotron;
