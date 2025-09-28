 import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function ViewUser() {
  const { id } = useParams();
  const nav = useNavigate();
  const [u, setU] = useState(null);

  useEffect(() => {
    let active = true;
    async function fetchUser() {
      try {
        const r = await api.get(`/users/${id}`);
        if (active) setU(r.data);
      } catch (err) {
        alert(err.response?.data?.error || err.response?.data?.errorMessage || "Failed to load user");
        nav("/");
      }
    }
    fetchUser();
    return () => { active = false; };
  }, [id, nav]);

  if (!u) return null;

  return (
    <>
      <h1>User Details</h1>
      <div className="card">
        <div className="kv"><span>ID</span><b>{u.id}</b></div>
        <div className="kv"><span>Full name</span><b>{u.fullName}</b></div>
        <div className="kv"><span>Email ID</span><b>{u.emailId}</b></div>
        <div className="kv"><span>Country</span><b>{u.country}</b></div>
        <div className="kv"><span>Mobile No</span><b>{u.mobileNo}</b></div>
        <div className="kv"><span>Created</span><b>{new Date(u.createdAt).toLocaleString()}</b></div>
      </div>
      <div className="actions" style={{marginTop:12}}>
        <Link className="btn btn-edit" to={`/users/${u.id}/edit`}>Edit</Link>
        <Link className="btn btn-back" to="/">Back</Link>
      </div>
    </>
  );
}

