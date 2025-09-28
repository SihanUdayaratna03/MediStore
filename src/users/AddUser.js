 import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function AddUser() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    emailId: "",
    country: "",
    mobileNo: "",
    setPassword: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    if (form.setPassword !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    try {
      await api.post("/users", form);
      nav("/");
    } catch (err) {
      setError(err.response?.data?.error || "Failed");
    }
  }

  return (
    <div className="container">
      <h1>User Registration</h1>
      <form onSubmit={submit} className="grid">
        <label>
          Full name
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            required
          />
        </label>
        <label>
          Email ID
          <input
            type="email"
            value={form.emailId}
            onChange={(e) => setForm({ ...form, emailId: e.target.value })}
            required
          />
        </label>
        <label>
          Country
          <input
            type="text"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            required
          />
        </label>
        <label>
          Mobile No
          <input
            type="text"
            value={form.mobileNo}
            onChange={(e) => setForm({ ...form, mobileNo: e.target.value })}
            required
          />
        </label>
        <label>
          Set password
          <input
            type="password"
            value={form.setPassword}
            onChange={(e) => setForm({ ...form, setPassword: e.target.value })}
            required
          />
        </label>
        <label>
          Confirm password
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            required
          />
        </label>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div className="actions">
          <button type="submit" className="btn btn-edit">Register</button>
          <button type="button" className="btn btn-back" onClick={() => nav("/")}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
