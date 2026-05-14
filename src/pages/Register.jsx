import { useState } from "react";
import API from "../api/axios";

function Register({ onSwitchToLogin }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await API.post("users/register/", {
        username,
        password,
        role,
      });

      alert("Registration successful!");
      onSwitchToLogin();

    } catch (err) {
      alert(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">

        <h1>Create Account</h1>

        <form onSubmit={handleRegister}>

          <input
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="customer">Customer</option>
            <option value="organizer">Organizer</option>
          </select>

          <button type="submit">Register</button>

        </form>

        <p>
          Already have an account?{" "}
          <span
            onClick={onSwitchToLogin}
            style={{
              color: "#38bdf8",
              cursor: "pointer"
            }}
          >
            Login here
          </span>
        </p>

      </div>
    </div>
  );
}

export default Register;