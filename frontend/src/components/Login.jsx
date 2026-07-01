import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { setAuthToken } from "./utils/auth";

function Login() { 
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const validateForm = () => {
    const newErrors = {};
  
    console.log("Validating form with:", formData); // Debugging
  
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!passwordRegex.test(formData.password)) {
      console.log("Password validation failed:", formData.password); // Debugging
      newErrors.password =
        "Password must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character";
    }
  
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e) => {
    console.log('handle submit ');
    e.preventDefault();
    if (!validateForm()) return;
  
    try {
      const response = await axios.post(
        "http://localhost:3000/api/login",
        formData
      );
      if (response.status === 200) {
        setAuthToken(response.data.token);
        navigate("/home", { state: { name: response.data.name } });
      } else {
        setErrors({ form: response.data.message || "Invalid credentials" });
      }
    } catch (error) {
      console.error("Error during login:", error);
      setErrors({
        form: error.response?.data?.message || "Error during login",
      });
    }
  };
  

  return (
    <>
      <div className="bg-gray-100 flex justify-center items-center h-screen">
        <div className="w-1/2 h-screen hidden lg:block">
          <img
            src="https://img.freepik.com/free-vector/login-concept-illustration_114360-739.jpg?ga=GA1.1.1326113295.1742042715&semt=ais_hybrid"
            alt="Placeholder"
            className="object-cover w-full h-full"
          />
        </div>

        <div className="lg:p-36 md:p-52 sm:p-20 p-8 w-full lg:w-1/2">
          <h1 className="text-2xl font-semibold mb-4">Login</h1>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="email" className="block text-gray-600">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                autoComplete="off"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="block text-gray-600">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                autoComplete="off"
              />
              {errors.password && (
                <p className="text-red-500 text-sm">{errors.password}</p>
              )}
            </div>

            {errors.form && (
              <p className="text-red-500 text-sm mb-4">{errors.form}</p>
            )}
            <div className="mb-6 text-blue-500">
              <a href="#" className="hover:underline">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-md py-2 px-4 w-full"
            >
              Login
            </button>
          </form>

          <div className="mt-6 text-blue-500 text-center">
            <button
              onClick={() => navigate("/signup")}
              className="hover:underline"
            >
              Sign up Here
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;