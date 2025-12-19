import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Form from "./Form";
import { taskData } from "../db";

const task = () => {
  const [formData, setformData] = useState({
    title: "",
    descriptiono: "",
    tag: "",
  });

  const { id } = useParams();
  const findTask = taskData.find((task) => String(task._id) === String(id));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setformData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  useEffect(() => {
    if (findTask) {
      setformData({
        title: findTask.title || "",
        description: findTask.description|| "",
        tag: findTask.tag|| "",
      });
    }
  }, [findTask]);



  return (
    <>
      <div className="wrapper">
        <Form  formTitle="Edit Task" formData={formData} onChange={handleChange} onSubmit={handleSubmit}/>
      </div>
    </>
  );
};

export default task;
