import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

type LoginData = {
  email: string;
  password: string;
};

type FormErrors = Partial<Record<keyof LoginData, string>>;

export default function Login() {
  const [formData, setFormData] = useState<LoginData>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const navigate = useNavigate();

  const validateField = (name: keyof LoginData, value: string) => {
    switch (name) {
      case "email":
        if (!value) return "Email is required";
        if (!/\S+@\S+\.\S+/.test(value)) return "Invalid email";
        return "";

      case "password":
        return value ? "" : "Password is required";

      default:
        return "";
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name as keyof LoginData, value),
    }));
  };

  const handleSubmit = () => {
    const newErrors: FormErrors = {};

    (Object.keys(formData) as (keyof LoginData)[]).forEach(
      (key) => {
        const error = validateField(key, formData[key]);
        if (error) newErrors[key] = error;
      }
    );

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      alert("No user found. Please sign up.");
      return;
    }

    const user = JSON.parse(storedUser);

    if (
      user.email === formData.email &&
      user.password === formData.password
    ) {
      navigate("/home");
    } else {
      alert("Invalid email or password");
    }
  };

  const goToSignup = () => {
    navigate("/");
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>

      <div className="form-group">
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>

      <div className="form-group">
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && (
          <p className="error">{errors.password}</p>
        )}
      </div>




      <button className="login-button" onClick={handleSubmit}>
  Login
</button>

<p className="login-text">
  Don’t have an account?
  <span className="link-button" onClick={goToSignup}>
    Sign up
  </span>
</p>
    </div>
  );
}
