import React, { useState, useRef, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { ref, set } from "firebase/database";
import { useNavigate } from "react-router-dom";
import "../Register.css";
import logo from "../assets/logo.png";

import { auth, db } from "../firebase";

export default function Register({ setProfile }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    countryCode: "+971",
    phoneNumber: "",
  });
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef();
  const navigate = useNavigate();

  const countryOptions = [
    { code: "+91", label: "🇮🇳 +91 (India)", length: 10 },
    { code: "+1", label: "🇺🇸 +1 (USA)", length: 10 },
    { code: "+44", label: "🇬🇧 +44 (UK)", length: 10 },
    { code: "+971", label: "🇦🇪 +971 (UAE)", length: 9 },
    { code: "+61", label: "🇦🇺 +61 (Australia)", length: 9 },
    { code: "+98", label: "🇮🇷 +98 (Iran)", length: 10 },
  ];

  const getPhoneLength = () => {
    const selected = countryOptions.find((c) => c.code === formData.countryCode);
    return selected ? selected.length : 10;
  };

  useEffect(() => {
    setFormData((prev) => ({ ...prev, phoneNumber: "" }));
    setPhoneError("");
  }, [formData.countryCode]);

  const validatePhone = () => {
    const maxLen = getPhoneLength();
    const phoneVal = formData.phoneNumber.trim();

    if (!/^\d+$/.test(phoneVal)) return "Phone number must contain only digits.";
    if (phoneVal.length !== maxLen)
      return `Phone number must be exactly ${maxLen} digits for ${
        countryOptions.find((c) => c.code === formData.countryCode)?.label
      }.`;
    return null;
  };

  const handleFiles = (e) => {
    setError("");
    const selected = Array.from(e.target.files);
    if (selected.length > 5) {
      setError("You can upload a maximum of 5 files.");
      fileInputRef.current.value = "";
      return;
    }
    setFiles(selected);
  };

  const removeFile = (file) => {
    const newFiles = files.filter((f) => f !== file);
    setFiles(newFiles);
    const dt = new DataTransfer();
    newFiles.forEach((f) => dt.items.add(f));
    fileInputRef.current.files = dt.files;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setPhoneError("");

    const { fullName, email, password, confirmPassword, countryCode, phoneNumber } = formData;

    const phoneErr = validatePhone();
    if (phoneErr) {
      setPhoneError(phoneErr);
      return;
    }
    if (!fullName) return setError("Full name is required.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (password !== confirmPassword) return setError("Passwords do not match.");

    const phone = countryCode + phoneNumber;

    try {
      setLoading(true);
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: fullName });
      await set(ref(db, "users/" + cred.user.uid), {
        fullName,
        email,
        phone,
        createdAt: new Date().toISOString(),
      });
      alert(`✅ Registration successful!\n\nName: ${fullName}\nEmail: ${email}\nPhone: ${phone}`);

      setProfile(cred.user);
      localStorage.setItem("profile", JSON.stringify(cred.user));

      navigate("/Login");
    } catch (err) {
      if (err.code === "auth/email-already-in-use") setError("This email is already registered.");
      else if (err.code === "auth/invalid-email") setError("Invalid email address.");
      else if (err.code === "auth/weak-password") setError("Password should be at least 6 characters.");
      else setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="mobile-container">
      <div className="form-box">
        <img src={logo} alt="Logo" className="logo" />
        <h1>Register Here</h1>

        <form className="form" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              required
            />
          </div>

          {/* Email */}
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          </div>

          {/* Phone */}
          <div className="input-group">
            <label>Phone Number</label>
            <div className="phone-input">
              <select
                value={formData.countryCode}
                onChange={(e) =>
                  setFormData({ ...formData, countryCode: e.target.value })
                }
              >
                {countryOptions.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <input
                type="tel"
                placeholder={`Enter ${getPhoneLength()} digit number`}
                value={formData.phoneNumber}
                maxLength={getPhoneLength()}
                onChange={(e) =>
                  setFormData({ ...formData, phoneNumber: e.target.value })
                }
                required
              />
            </div>
            {phoneError && <p className="error-text">{phoneError}</p>}
          </div>

          {/* Password */}
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
            />
          </div>

          {/* Confirm Password */}
          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData({ ...formData, confirmPassword: e.target.value })
              }
              required
            />
          </div>

          {/* File Upload */}
          <div className="input-group">
            <label>Upload Documents (Max 5)</label>
            <div className="file-upload">
              <input
                type="file"
                multiple
                ref={fileInputRef}
                onChange={handleFiles}
                accept=".jpg,.jpeg,.png,.pdf,.docx"
              />
              <p>Click to upload files</p>
            </div>
            <div className="file-list">
              {files.map((file, idx) => (
                <div key={idx} className="file-item">
                  <span>{file.name}</span>
                  <button type="button" onClick={() => removeFile(file)}>
                    ✖
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        {error && <p className="error-text">{error}</p>}

        <p className="login-link">
          Already have an account? <a href="/Login">Login</a>
        </p>
      </div>
    </div>
  );
}
