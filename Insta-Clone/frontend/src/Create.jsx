import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Create() {
  const navigate = useNavigate();

  /* ====== FORM STATE ====== */
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [dobDay, setDobDay] = useState("");
  const [dobMonth, setDobMonth] = useState("");
  const [dobYear, setDobYear] = useState("");
  const [errors, setErrors] = useState({});
  const [usernameAvailable, setUsernameAvailable] = useState(true);

  /* ====== DOB OPTIONS ====== */
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const months = [
    "Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"
  ];
  const years = Array.from({ length: 100 }, (_, i) => 2026 - i); // last 100 years

  /* ====== VALIDATION ====== */
  const validate = async () => {
    const newErrors = {};
    
    if (!fullName.trim()) newErrors.fullName = "Name is required";
    if (!username.trim()) newErrors.username = "Username is required";
    if (!dobDay || !dobMonth || !dobYear) newErrors.dob = "Complete DOB required";

    // Email or Phone Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!emailOrPhone.trim()) newErrors.emailOrPhone = "Email or phone required";
    else if (isNaN(emailOrPhone)) {
      // contains letters → email
      if (!emailRegex.test(emailOrPhone)) newErrors.emailOrPhone = "Invalid email format";
    } else {
      // all digits → phone
      if (!phoneRegex.test(emailOrPhone)) newErrors.emailOrPhone = "Invalid phone number";
    }

    // Password
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6) newErrors.password = "Password must be 6+ chars";

    // Check username uniqueness via API
    if (username.trim()) {
      try {
        const res = await axios.get(`http://localhost:3001/checkUsername/${username}`);
        if (!res.data.available) {
          newErrors.username = "Username already taken";
          setUsernameAvailable(false);
        } else setUsernameAvailable(true);
      } catch (err) {
        console.error(err);
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ====== SUBMIT ====== */
 const handleSubmit = async (e) => {
  e.preventDefault();
  if (!(await validate())) return;

  const dob = `${dobYear}-${dobMonth.toString().padStart(2,"0")}-${dobDay.toString().padStart(2,"0")}`;

  const formData = { emailOrPhone, password, fullName, username, dob };

  try {
    const res = await axios.post("http://localhost:3001/createUser", formData);
    alert(res.data.message); // "User created successfully"
    navigate("/"); // Redirect to login or home
  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || "Something went wrong");
  }
};

  return (
    <div
      className="container-fluid min-vh-100 d-flex flex-column align-items-center"
      style={{ backgroundColor: "#0f1c24", paddingTop: "16px" }}
    >
      <div style={{ width: "380px", color: "#fff", marginTop: "24px" }}>
        {/* BACK ARROW */}
        <div
          style={{ marginBottom: "18px", cursor: "pointer", width: "fit-content" }}
          onClick={() => navigate("/")}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
          </svg>
        </div>

        {/* HEADER */}
        <div className="mb-4">
          <span style={{ color: "#9fb3c8", fontSize: "14px" }}>∞ Meta</span>
          <h4 className="mt-2">Get started on Instagram</h4>
          <p style={{ color: "#9fb3c8", fontSize: "14px" }}>
            Sign up to see photos and videos from your friends.
          </p>
        </div>

        {/* ====== FORM ====== */}
        <form onSubmit={handleSubmit}>
          {/* EMAIL / PHONE */}
          <label className="mb-1" style={labelStyle}>Mobile number or email address</label>
          <input
            name="emailOrPhone"
            className="form-control mb-3"
            placeholder="Mobile number or email address"
            style={inputStyle}
            value={emailOrPhone}
            onChange={e => setEmailOrPhone(e.target.value)}
          />
          {errors.emailOrPhone && <small style={helperText}>{errors.emailOrPhone}</small>}

          {/* PASSWORD */}
          <label className="mt-4 mb-1" style={labelStyle}>Password</label>
          <input
            name="password"
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            style={inputStyle}
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          {errors.password && <small style={helperText}>{errors.password}</small>}

          {/* DOB */}
          <label className="mt-3 mb-2" style={labelStyle}>Date of birth</label>
          <div className="d-flex gap-2 mb-3">
            <select
              name="day"
              className="form-select"
              style={inputStyle}
              value={dobDay}
              onChange={e => setDobDay(e.target.value)}
            >
              <option value="">Day</option>
              {days.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select
              name="month"
              className="form-select"
              style={inputStyle}
              value={dobMonth}
              onChange={e => setDobMonth(e.target.value)}
            >
              <option value="">Month</option>
              {months.map((m,i) => <option key={m} value={i+1}>{m}</option>)}
            </select>
            <select
              name="year"
              className="form-select"
              style={inputStyle}
              value={dobYear}
              onChange={e => setDobYear(e.target.value)}
            >
              <option value="">Year</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          {errors.dob && <small style={helperText}>{errors.dob}</small>}

          {/* NAME */}
          <label className="mb-1" style={labelStyle}>Name</label>
          <input
            name="fullName"
            className="form-control mb-3"
            placeholder="Full name"
            style={inputStyle}
            value={fullName}
            onChange={e => setFullName(e.target.value)}
          />
          {errors.fullName && <small style={helperText}>{errors.fullName}</small>}

          {/* USERNAME */}
          <label className="mb-1" style={labelStyle}>Username</label>
          <input
            name="username"
            className="form-control mb-4"
            placeholder="Username"
            style={inputStyle}
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
          {errors.username && <small style={helperText}>{errors.username}</small>}

          {/* TERMS */}
          <p style={termsText}>
            People who use our service may have uploaded your contact information to Instagram. <span style={linkStyle}>Learn more.</span>
          </p>

          <p style={termsText}>
            By tapping Submit, you agree to create an account and to Instagram’s
            <span style={linkStyle}> Terms</span>,
            <span style={linkStyle}> Privacy Policy</span> and
            <span style={linkStyle}> Cookies Policy</span>.
          </p>

          {/* SUBMIT */}
          <button type="submit" className="btn w-100 mb-3" style={loginBtn}>
            Submit
          </button>
        </form>

        {/* BACK TO LOGIN */}
        <button className="btn w-100" style={secondaryBtn} onClick={() => navigate("/")}>
          I already have an account
        </button>

        {/* PLACEHOLDER FIX */}
        <style>{`input::placeholder { color: #8e9aa7 !important; opacity: 1; }`}</style>
      </div>

      {/* FOOTER */}
      <div style={{ marginTop: "60px", paddingBottom: "24px", textAlign: "center", fontSize: "12px", color: "#9fb3c8", maxWidth: "100%" }}>
        <div style={{ marginBottom: "8px", lineHeight: "1.6" }}>
          <span style={footerLink}>Meta</span>
          <span style={footerLink}>About</span>
          <span style={footerLink}>Blog</span>
          <span style={footerLink}>Jobs</span>
          <span style={footerLink}>Help</span>
          <span style={footerLink}>API</span>
          <span style={footerLink}>Privacy</span>
          <span style={footerLink}>Terms</span>
          <span style={footerLink}>Locations</span>
          <span style={footerLink}>Instagram Lite</span>
          <span style={footerLink}>Contact uploading and non-users</span>
          <span style={footerLink}>Meta Verified</span>
        </div>
        <div>English (UK) © 2026 Instagram from Meta</div>
      </div>
    </div>
  );
}

/* ===== STYLES ===== */
const inputStyle = { backgroundColor: "#16242f", border: "1px solid #2a3a46", color: "#fff", borderRadius: "12px", padding: "14px" };
const labelStyle = { fontSize: "14px", color: "#9fb3c8" };
const helperText = { fontSize: "12px", color: "#ff6b6b" };
const termsText = { fontSize: "12px", color: "#9fb3c8", lineHeight: "1.5" };
const linkStyle = { color: "#4da3ff", cursor: "pointer" };
const loginBtn = { backgroundColor: "#1877f2", color: "#fff", borderRadius: "999px", padding: "12px" };
const secondaryBtn = { backgroundColor: "transparent", border: "1px solid #2a3a46", color: "#fff", borderRadius: "999px", padding: "12px" };
const footerLink = { margin: "0 6px", cursor: "pointer" };

export default Create;
