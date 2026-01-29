import React from "react";
import image from "./assets/image.png";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="container-fluid min-vh-100 d-flex flex-column p-0">

      {/* PLACEHOLDER STYLE */}
      <style>{`
        .dark-input::placeholder {
          color: #9fb3c8;
          opacity: 1;
        }
      `}</style>

      {/* ================= MAIN CONTENT ================= */}
      <div className="row flex-grow-1 m-0">

        {/* LEFT SECTION (FIXED BACKGROUND) */}
        <div
          className="col-md-6 d-none d-md-flex justify-content-center align-items-center"
          style={{
            background: "#060e14",
          }}
        >
          <img
            src={image}
            alt="Instagram preview"
            style={{
              maxWidth: "85%",
              maxHeight: "85%",
              objectFit: "contain",
            }}
          />
        </div>

        {/* RIGHT SECTION */}
        <div
          className="col-md-6 d-flex justify-content-center align-items-center"
          style={{ backgroundColor: "#0f1c24" }}
        >
          <div style={{ width: "360px", color: "#ffffff" }}>

            <h5 className="mb-4 fw-semibold">Log in to Instagram</h5>

            <input
              className="form-control mb-3 dark-input"
              placeholder="Mobile number, username or email address"
              style={inputStyle}
            />

            <input
              type="password"
              className="form-control mb-3 dark-input"
              placeholder="Password"
              style={inputStyle}
            />

            <button className="btn w-100 mb-3" style={loginBtn}>
              Log in
            </button>

            <div className="text-center mb-4">
              <a href="#" style={linkStyle}>
                Forgotten password?
              </a>
            </div>

            <Link to="/create" className="btn w-100" style={createBtn}>
              Create new account
            </Link>

            <div className="text-center mt-4 text-muted">
              <small>∞ Meta</small>
            </div>

          </div>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <footer
        className="text-center py-4"
        style={{
          backgroundColor: "#000000",
          color: "#9fb3c8",
          fontSize: "12px",
        }}
      >
        <div className="d-flex flex-wrap justify-content-center gap-3 mb-2">
          <span>Meta</span>
          <span>About</span>
          <span>Blog</span>
          <span>Jobs</span>
          <span>Help</span>
          <span>API</span>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Locations</span>
          <span>Instagram Lite</span>
          <span>Threads</span>
          <span>Meta Verified</span>
        </div>
        <div>English (UK) © 2026 Instagram from Meta</div>
      </footer>
    </div>
  );
}

/* ================= STYLES ================= */

const inputStyle = {
  backgroundColor: "#16242f",
  border: "1px solid #2a3a46",
  color: "#ffffff",
  borderRadius: "12px",
  padding: "14px",
};

const loginBtn = {
  backgroundColor: "#1877f2",
  color: "#ffffff",
  borderRadius: "999px",
  padding: "12px",
  fontWeight: "600",
};

const createBtn = {
  backgroundColor: "transparent",
  border: "1px solid #1877f2",
  color: "#1877f2",
  borderRadius: "999px",
  padding: "12px",
};

const linkStyle = {
  color: "#9fb3c8",
  textDecoration: "none",
};

export default Login;
