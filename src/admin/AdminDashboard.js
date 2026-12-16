import React, { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../services/api";
import AdminSkills from "./AdminSkills";

export default function AdminDashboard({ token, onLogout }) {
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch((err) => setError(err.message));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);

    try {
      const updated = await updateProfile(profile, token);
      setProfile(updated);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between mb-4">
        <h2>Portfolio Admin</h2>

        <button
          className="btn btn-outline-danger"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>

      {message && (
        <div className="alert alert-success">{message}</div>
      )}

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {profile ? (
        <div className="card p-4">
          <h4>Edit Profile</h4>

          <form onSubmit={handleSave}>
            <label htmlFor="profileName">Full Name</label>
            <input
              id="profileName"
              name="name"
              className="form-control mb-3"
              value={profile.name}
              onChange={handleChange}
              maxLength={150}
              required
            />

            <label htmlFor="profileTitle">Professional Title</label>
            <input
              id="profileTitle"
              name="title"
              className="form-control mb-3"
              value={profile.title}
              onChange={handleChange}
              maxLength={150}
              required
            />

            <label htmlFor="profileUniversity">University</label>
            <input
              id="profileUniversity"
              name="university"
              className="form-control mb-3"
              value={profile.university || ""}
              onChange={handleChange}
              maxLength={200}
            />

            <button
              type="submit"
              className="btn btn-success"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      ) : (
        !error && <p>Loading profile...</p>
      )}
      <AdminSkills token={token} />
    </div>
  );
}