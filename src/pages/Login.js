import { useState } from "react";
import "../CSS/Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // 🔹 Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 Validation function (CLEAN)
  const validate = () => {
    let newErrors = {};

    // Email validation
    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    // Password validation
    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 8) {
      newErrors.password = "Minimum 8 characters required";
    }

    return newErrors;
  };

  // 🔹 Handle submit
  const handleLogin = async () => {
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    try {
      await axios.post("http://localhost:5000/login", form);
      navigate("/dashboard");
    } catch {
      setErrors({ general: "Invalid login credentials" });
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-box">
        
        {/* LEFT */}
        <div className="login-left">
          <h2>User Login</h2>

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? "input error" : "input"}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}

          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className={errors.password ? "input error" : "input"}
          />
          {errors.password && <p className="error-text">{errors.password}</p>}

          {/* GENERAL ERROR */}
          {errors.general && (
            <p className="error-text">{errors.general}</p>
          )}

          <div className="login-options">
            <label>
              <input type="checkbox" /> Remember
            </label>
            <span>Forgot Password?</span>
          </div>

          <button onClick={handleLogin}>SUBMIT</button>
        </div>

        {/* RIGHT */}
        <div className="login-right">
          <img
            src="https://cdn-icons-png.flaticon.com/512/6195/6195700.png"
            alt="login"
          />
        </div>
      </div>
    </div>
  );
}

export default Login;