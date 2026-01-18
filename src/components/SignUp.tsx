import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

type SignUpdata = {
  name: string;
  email: string;
  password: string;
  age: number;
  gender: "male" | "female" | "dontreaveal";
};

type FormErrors = Partial<Record<keyof SignUpdata, string>>;

const initialSignupData: SignUpdata = {
  name: "",
  email: "",
  password: "",
  age: 0,
  gender: "dontreaveal",
};

export default function Signup() {
  const [formData, setFormData] = useState<SignUpdata>(initialSignupData);
  const [errors, setErrors] = useState<FormErrors>({});
  const navigate = useNavigate();

  const validateField = (name: keyof SignUpdata, value: any) => {
    switch (name) {
      case "name":
        return value.trim() ? "" : "Name is required";

      case "email":
        if (!value) return "Email is required";
        if (!/\S+@\S+\.\S+/.test(value)) return "Invalid email address";
        return "";

      case "password":
        if (!value) return "Password is required";
        if (value.length < 6)
          return "Password must be at least 6 characters";
        return "";

      case "age":
        if (!value || value <= 0) return "Age is required";
        if (value < 13) return "Must be at least 13 years old";
        return "";

      case "gender":
        return value ? "" : "Gender is required";

      default:
        return "";
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    const processedValue =
      name === "age" ? Number(value) : value;

    setFormData((prev) => ({
      ...prev,
      [name]: processedValue,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(
        name as keyof SignUpdata,
        processedValue
      ),
    }));
  };

  const handleSubmit = () => {
    const newErrors: FormErrors = {};

    (Object.keys(formData) as (keyof SignUpdata)[]).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    localStorage.setItem("user", JSON.stringify(formData));
    navigate("/login");
  };
  const goToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="signup-container">
      <h2>Sign Up</h2>

      <div className="form-group">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>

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

      <div className="form-group">
        <input
          type="number"
          name="age"
          min={0}
          max={120}
          step={1}
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
        />
        {errors.age && <p className="error">{errors.age}</p>}
      </div>

      <div className="form-group">
  <div className="radio-group">
    <label>
      <input
        type="radio"
        name="gender"
        value="male"
        checked={formData.gender === "male"}
        onChange={handleChange}
      />
      Male
    </label>

    <label>
      <input
        type="radio"
        name="gender"
        value="female"
        checked={formData.gender === "female"}
        onChange={handleChange}
      />
      Female
    </label>

    <label>
      <input
        type="radio"
        name="gender"
        value="dontreaveal"
        checked={formData.gender === "dontreaveal"}
        onChange={handleChange}
      />
      Prefer not to say
    </label>
  </div>

  {errors.gender && <p className="error">{errors.gender}</p>}
</div>


      <button className="primary-button" onClick={handleSubmit}>Signup</button>

      <p className="login-text">
  Already have an account?
  <button
    type="button"
    className="link-button"
    onClick={goToLogin}
  >
    Login
  </button>
</p>
    </div>
  );
}
