 import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);

  async function load() {
    try {
      const r = await api.get("/users");
      setUsers(r.data);
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.errorMessage || "Failed to load users");
    }
  }

  useEffect(() => { load(); }, []);

  async function del(id) {
    const ok = window.confirm("Delete this user?");
    if (!ok) return;
    try {
      await api.delete(`/users/${id}`);
      load();
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.errorMessage || "Failed to delete");
    }
  }

  return (
    <>
      <h1>MediStore Users</h1>
      <div className="actions">
        <Link className="btn btn-edit" to="/users/new">Add User</Link>
        <button className="btn btn-view" onClick={() => { load(); setOpen(true); }}>Open Users</button>
      </div>

      <div className={open ? "modal show" : "modal"} onClick={e => { if (e.target.classList.contains("modal")) setOpen(false); }}>
        <div className="modal-card">
          <div className="modal-head">
            <h2>Users</h2>
            <button className="btn btn-back" onClick={() => setOpen(false)}>Close</button>
          </div>
          <div className="modal-body">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Country</th>
                  <th>Mobile</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.fullName}</td>
                    <td>{u.emailId}</td>
                    <td>{u.country}</td>
                    <td>{u.mobileNo}</td>
                    <td className="actions">
                      <Link className="btn btn-view" to={`/users/${u.id}`}>View</Link>
                      <Link className="btn btn-edit" to={`/users/${u.id}/edit`}>Edit</Link>
                      <button className="btn btn-delete" onClick={() => del(u.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {users.length===0 && <tr><td colSpan="6">No users</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
