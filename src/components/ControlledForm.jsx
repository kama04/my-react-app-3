import { useState } from "react";

export default function ControlledForm({ setUser }) {
  const [form, setForm] = useState({ name: "", username: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser(form);
    console.log("New user from form:", form);
    alert(`Пользователь зарегистрирован: ${form.name}`);
    setForm({ name: "", username: "", email: "" }); 
  };

  return (
    <form className="border p-4 rounded mb-4 shadow-sm" onSubmit={handleSubmit}>
      <h2 className="mb-3">Registration</h2>

      <div className="mb-3">
        <label className="form-label">Name:</label>
        <input
          className="form-control"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Username:</label>
        <input
          className="form-control"
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Enter username"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Email:</label>
        <input
          className="form-control"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter email"
        />
      </div>

      <button type="submit" className="btn btn-primary w-100">
        Register
      </button>
    </form>
  );
}

