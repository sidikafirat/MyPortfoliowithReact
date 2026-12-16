import React, { useEffect, useState } from "react";
import {
  getAdminSkills,
  createSkill,
  updateSkill,
  deleteSkill,
} from "../services/api";


const emptyForm = {
  name: "",
  category: "",
  icon: "",
  displayOrder: 0,
  visible: true,
};

export default function AdminSkills({ token }) {
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getAdminSkills(token)
      .then(setSkills)
      .catch((err) => setError(err.message));
  }, [token]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");

    const data = {
      ...form,
      displayOrder: Number(form.displayOrder),
    };

    try {
      if (editingId !== null) {
        await updateSkill(editingId, data, token);
      } else {
        await createSkill(data, token);
      }

      setSkills(await getAdminSkills(token));
      resetForm();
      setMessage("Skill saved successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleEdit = (skill) => {
    setEditingId(skill.id);

    setForm({
      name: skill.name,
      category: skill.category,
      icon: skill.icon || "",
      displayOrder: skill.displayOrder,
      visible: skill.visible,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this skill?")) return;

    setBusy(true);
    setError("");
    setMessage("");

    try {
      await deleteSkill(id, token);
      setSkills(await getAdminSkills(token));

      if (editingId === id) resetForm();

      setMessage("Skill deleted successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card p-4 mt-4">

      <h3>Manage Skills</h3>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {message && (
        <div className="alert alert-success">{message}</div>
      )}

      <form onSubmit={handleSubmit} className="mb-4">

        <label htmlFor="skillName">Skill Name</label>
        <input
          id="skillName"
          name="name"
          className="form-control mb-3"
          value={form.name}
          onChange={handleChange}
          maxLength={100}
          required
        />

        <label htmlFor="skillCategory">Category</label>
        <input
          id="skillCategory"
          name="category"
          className="form-control mb-3"
          value={form.category}
          onChange={handleChange}
          maxLength={100}
          required
        />

        <label htmlFor="skillIcon">Icon</label>
        <input
          id="skillIcon"
          name="icon"
          className="form-control mb-3"
          value={form.icon}
          onChange={handleChange}
          maxLength={100}
        />

        <label htmlFor="skillOrder">Display Order</label>
        <input
          id="skillOrder"
          type="number"
          name="displayOrder"
          min="0"
          step="1"
          className="form-control mb-3"
          value={form.displayOrder}
          onChange={handleChange}
          required
        />

        <div className="form-check mb-3">
          <input
            id="skillVisible"
            type="checkbox"
            name="visible"
            className="form-check-input"
            checked={form.visible}
            onChange={handleChange}
          />

          <label htmlFor="skillVisible">
            Visible on portfolio
          </label>
        </div>

        <button
          type="submit"
          className="btn btn-success me-2"
          disabled={busy}
        >
          {editingId !== null ? "Update Skill" : "Add Skill"}
        </button>

        {editingId !== null && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={resetForm}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Order</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {skills.map((skill) => (
              <tr key={skill.id}>
                <td>{skill.name}</td>
                <td>{skill.category}</td>
                <td>{skill.displayOrder}</td>
                <td>{skill.visible ? "Visible" : "Hidden"}</td>

                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    disabled={busy}
                    onClick={() => handleEdit(skill)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    disabled={busy}
                    onClick={() => handleDelete(skill.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}