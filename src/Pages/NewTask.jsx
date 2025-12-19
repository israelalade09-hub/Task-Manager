import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Form from "./Form";

const API_URL = import.meta.env.VITE_API_BASE_URL;

const NewTask = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tag: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/api/v1/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Failed to create task");
      }

      await res.json();

      // redirect to all tasks after successful create
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Could not create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wrapper">
      {error && <p className="text-red-500 mb-4">{error}</p>}

      <Form
        formTitle="New Task"
        formData={formData}
        onChange={handleChange}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
};

export default NewTask;