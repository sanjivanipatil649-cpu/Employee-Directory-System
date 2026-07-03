import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../style/Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    if (
      user?.email === email &&
      user?.password === password
    ) {
      localStorage.setItem("token", "123456");
      navigate("/dashboard");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="login-page">

      {/* Left Side */}

      <div className="login-container">

        <div className="card">

          <h1>Welcome Back</h1>

          <p className="subtitle">
            Login to continue
          </p>

          <form onSubmit={loginUser}>

            <input
              type="email"
              placeholder="Email Address"
              onChange={(e)=>setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              onChange={(e)=>setPassword(e.target.value)}
            />

            <button type="submit">
              Login
            </button>

          </form>

          <div className="link">
            Don't have an account?
            <Link to="/register"> Register</Link>
          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="login-image">

        <img
  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200"
  alt="Employees"
/>
        <div className="overlay">

          <h2>Employee Management System</h2>

          <p>
        Manage employees, departments,
          attendance, payroll, and performance
        all in one secure platform.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;