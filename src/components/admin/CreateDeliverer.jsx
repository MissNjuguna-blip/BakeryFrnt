import React, { useState } from "react";
import api from "../context/api/api";

const CreateDeliverer = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    name: "",
    phone: "",
    profile_image: null,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
        const data = new FormData();

        data.append("username", formData.username);
        data.append("email", formData.email);
        data.append("password", formData.password);
        data.append("name", formData.name);
        data.append("phone", formData.phone);

        if (formData.profile_image) {
            data.append(
                "profile_image",
                formData.profile_image
            );
        }

        // IMPORTANT:
        // Actually send the FormData
        const res = await api.post(
            "admin/register/",
            data
        );

        console.log("Deliverer created:", res.data);

          setMessage("Deliverer created successfully!");

          setFormData({
              username: "",
              email: "",
              password: "",
              name: "",
              phone: "",
              profile_image: null,
          });

      } catch (error) {

          console.log(
              "Create deliverer error:",
              error.response?.data
          );

          setError(
              error.response?.data ||
              "Failed to create deliverer."
          );

      } finally {
          setLoading(false);
      }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">

      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-8">

        <h1 className="dash-header text-4xl md:text-5xl font-bold">
          Create Deliverer
        </h1>

        <p className="text-gray-500 mt-2">
          Register a new delivery staff member.
        </p>

      </div>

      {/* Form Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-8">

        <div className="flex items-center gap-4 mb-8">

          <div className="bg-amber-100 text-amber-800 w-14 h-14 rounded-full flex items-center justify-center text-2xl">
            <i className="bi bi-person-plus-fill"></i>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-amber-900">
              Deliverer Details
            </h2>

            <p className="text-gray-500">
              Enter the information below.
            </p>
          </div>

        </div>

        {/* Success */}
        {message && (
          <div className="bg-green-100 border border-green-300 text-green-700 rounded-lg p-4 mb-5">
            {message}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 rounded-lg p-4 mb-5">
            {typeof error === "object"
              ? JSON.stringify(error)
              : error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* Name + Username */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Username
              </label>

              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="johndoe"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

          </div>

          {/* Email + Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="0712345678"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

          </div>

          {/* Password */}
          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Temporary Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="At least 8 characters"
              minLength={8}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />

            <p className="text-sm text-gray-400 mt-1">
              The deliverer can use this password to log in.
            </p>

          </div>

          {/* Profile Image */}
          <div>

            <label className="block mb-2 font-medium text-gray-700">
              Profile Image
            </label>

            <input
              type="file"
              name="profile_image"
              accept="image/*"
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />

          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-800 text-white rounded-lg py-3 font-semibold text-lg hover:bg-amber-900 transition disabled:bg-gray-400"
          >

            {loading ? (
              <>
                <i className="bi bi-arrow-repeat animate-spin mr-2"></i>
                Creating Deliverer...
              </>
            ) : (
              <>
                <i className="bi bi-person-plus-fill mr-2"></i>
                Create Deliverer
              </>
            )}

          </button>

        </form>

      </div>

    </div>
  );
};

export default CreateDeliverer;