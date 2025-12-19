import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Addsign from "../assets/AddImage.svg";
import Mappedtask from "../Components/Mappedtask";
import Backtotop from "../Components/Backtotop";

const API_URL = import.meta.env.VITE_API_BASE_URL;

const AllTask = () => {
  console.log(API_URL);

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getTasks() {
    try {
      const res = await fetch(`${API_URL}/api/v1/tasks`);

      if (!res.ok) {
        throw new Error("Failed to fetch tasks");
      }

      const data = await res.json();
      setTasks(data.tasks);
      // ↑ supports APIs that return { data: [...] } OR just [...]
    } catch (err) {
      console.error(err);
      setError("Could not load tasks");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <>
      <div className="wrapper">
        <section className="flex justify-between items-center mb-10">
          <h1 className="font-family-Signika Negative font-weight-500 md:text-[50px] text-[40px]">
            My Tasks
          </h1>

          <Link
            className="text-[#974FD0] flex gap-3 font-family-Signika Negative font-weight-500 md:text-[24px] text-[20px] items-center"
            to="/New-task"
          >
            <img src={Addsign} alt="Add Task" />
            Add new Task
          </Link>
        </section>

        {/* LOADING STATE */}
        {loading && <p>Loading tasks...</p>}

        {/* ERROR STATE */}
        {error && <p className="text-red-500">{error}</p>}

        {/* TASK LIST */}
        <section className="flex flex-col gap-10 md:gap-18 items-center">
          {!loading &&
            tasks.map((task) => {
              const { _id, title, description, tag } = task;

              return (
                <div
                  key={_id}
                  className="border-[0.5] rounded-lg py-4 md:py-6 px-4 md:px-6 shadow-[0px_4px_4px_rgba(0,0,0,0.25)]"
                >
                  <Mappedtask
                    title={title}
                    description={description}
                    tag={tag}
                    _id={_id}
                  />
                </div>
              );
            })}
        </section>
      </div>

      <Backtotop />
    </>
  );
};

export default AllTask;
