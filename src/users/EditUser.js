 import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../api";

export default function EditUser() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState({ fullName:"", emailId:"", country:"", mobileNo:"", setPassword:"", confirmPassword:"" });
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function fetchUser() {
      try {
        const r = await api.get(`/users/${id}`);
        if (active) {
          setForm({
            fullName: r.data.fullName,
            emailId: r.data.emailId,
            country: r.data.country,
            mobileNo: r.data.mobileNo,
            setPassword: "",
            confirmPassword: ""
          });
        }
      } catch (err) {
        alert(err.response?.data?.error || err.response?.data?.errorMessage || "Failed to load user");
        nav("/");
      }
    }
    fetchUser();
    return () => { active = false; };
  }, [id, nav]);

  async function submit(e) {
    e.preventDefault();
    setError("");
    const payload = {
      fullName: form.fullName,
      emailId: form.emailId,
      country: form.country,
      mobileNo: form.mobileNo
    };
    if (form.setPassword || form.confirmPassword) {
      if (form.setPassword !== form.confirmPassword) {
        setError("Passwords do not match");
        return;
      }
      payload.setPassword = form.setPassword;
      payload.confirmPassword = form.confirmPassword;
    }
    try {
      await api.put(`/users/${id}`, payload);
      nav(`/users/${id}`);
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.errorMessage || "Failed");
    }
  }

  return (
    <>
      <h1>Edit User</h1>
      <form onSubmit={submit}>
        <div className="grid">
          <label>Full name<input value={form.fullName} onChange={e=>setForm({...form,fullName:e.target.value})} required /></label>
          <label>Email ID<input type="email" value={form.emailId} onChange={e=>setForm({...form,emailId:e.target.value})} required /></label>
          <label>Country<input value={form.country} onChange={e=>setForm({...form,country:e.target.value})} required /></label>
          <label>Mobile No<input value={form.mobileNo} onChange={e=>setForm({...form,mobileNo:e.target.value})} required /></label>
          <label>Set password<input type="password" value={form.setPassword} onChange={e=>setForm({...form,setPassword:e.target.value})} minLength={6} /></label>
          <label>Confirm password<input type="password" value={form.confirmPassword} onChange={e=>setForm({...form,confirmPassword:e.target.value})} minLength={6} /></label>
        </div>
        <div className="actions" style={{marginTop:12}}>
          <button className="btn btn-edit" type="submit">Save Changes</button>
          <Link className="btn btn-back" to={`/users/${id}`}>Cancel</Link>
        </div>
      </form>
      {error && <div style={{marginTop:12,color:"crimson"}}>{error}</div>}
    </>
  );
}
