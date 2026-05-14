import { useState } from "react";
import API from "../api/axios";

function Login({ onLogin, onSwitchToRegister }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("users/login/", {
        username,
        password,
      });

      const token = res.data.access;

      localStorage.setItem("token", token);
      localStorage.setItem("username", res.data.username);
      localStorage.setItem(
        "role",
        (res.data.role || "customer").toLowerCase()
      );

      onLogin();

    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">

        <h1>Login</h1>

        <form onSubmit={handleLogin}>

          <input
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>

        </form>

        <p>
          Not registered?{" "}
          <span
            onClick={onSwitchToRegister}
            style={{
              color: "#38bdf8",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            Create account
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;