import { useState } from "react";
import { useNavigate } from "react-router";
import api, { errorMessage } from "../services/api";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (form.password.length < 8) {
      return setError("Password must be at least 8 characters");
    }
    try {
      await api.post("/auth/register", form);
      navigate("/login", { state: { registered: true } });
    } catch (e) {
      setError(errorMessage(e, "Registration failed"));
    }
  };

  return (
    <section>
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" value={form.name} onChange={change} />
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={form.email} onChange={change} />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={form.password} onChange={change} />
        {error && <p role="alert">{error}</p>}
        <button type="submit">Create account</button>
      </form>
    </section>
  );
}

export default Register;
