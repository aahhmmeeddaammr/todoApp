import { Button, Card, Progress, Textarea, TextInput } from "flowbite-react";
import React, { useContext, useEffect } from "react";
import { FaTasks } from "react-icons/fa";
import { SiGoogletasks } from "react-icons/si";
import { FaArrowTrendUp } from "react-icons/fa6";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { API_BASEURL } from "../../lib/api.js";
import { useNavigate } from "react-router-dom";
import { TaskContext } from "../../context/TasksContextProvider.jsx";

const HomePage = () => {
  const { tasks, getUserTasks, taskAnalyzes } = useContext(TaskContext);

  const navigate = useNavigate();
  const schema = z.object({
    Title: z.string().min(1),
    Description: z.string().min(10),
  });
  const form = useForm({
    defaultValues: {
      Title: "",
      Description: "",
    },
    resolver: zodResolver(schema),
    mode: "onBlur",
  });
  const {
    register,
    handleSubmit,
    formState: { touchedFields, errors },
  } = form;

  const handleAddTask = (values) => {
    axios
      .post(`${API_BASEURL}/task/add-task`, values, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(({ data }) => {
        navigate("/tasks");
        console.log(data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getUserTasks();
  }, []);
  return (
    <div className="w-11/12 md:w-10/12 mx-auto">
      <section className="">
        <form onSubmit={handleSubmit(handleAddTask)} action="" className="mx-auto mt-5 p-5 shadow-2xl flex flex-col gap-4 rounded-md">
          <div className="text-center">
            <h1 className="text-4xl font-bold">Create Task</h1>
            <p>Add new tasks and view your progress</p>
          </div>
          <div className="">
            <label htmlFor="Task">Task name:</label>
            <TextInput {...register("Title")} id="Task" placeholder="Task name..." />
            {touchedFields?.Title && errors?.Title && (
              <p className="bg-red-200 border-1 border-red-600 p-2 rounded-md text-red-600">{errors?.Title?.message}</p>
            )}
          </div>
          <div className="">
            <label htmlFor="desc">Task description</label>
            <Textarea {...register("Description")} id="desc" placeholder="Task Description..." rows={4} />
            {touchedFields?.Description && errors?.Description && (
              <p className="bg-red-200 border-1 border-red-600 p-2 rounded-md text-red-600">{errors?.Description?.message}</p>
            )}
          </div>
          <Button type="submit">Create</Button>
        </form>
      </section>
      <p className="text-4xl font-semibold text-center my-3 relative before:bg-black before:h-px before:w-5/12 before:top-1/2 before:-translate-y-1/2 before:content-[''] before:left-0 before:absolute after:bg-black after:h-px after:w-5/12 after:top-1/2 after:-translate-y-1/2 after:content after:content-[''] after:right-0 after:absolute">
        Summary
      </p>
      <section className="my-5 flex justify-between gap-3">
        <div className="w-full shadow-lg border-1 border-gray-100 p-3 h-fit flex items-center gap-5 rounded-md px-5">
          <div className="bg-gradient-to-br from-primary-600 to-green-400 text-white p-3 rounded-md">
            <FaTasks size={20} />
          </div>
          <div className="">
            <p className="text-xl font-bold dark:text-gray-400">{tasks.length}</p>
            <h5 className="tracking-tight text-gray-500 dark:text-white">Total Tasks</h5>
          </div>
        </div>
        <div className="w-full shadow-lg border-1 border-gray-100 p-3 h-fit flex items-center gap-5 rounded-md px-5">
          <div className="bg-gradient-to-br from-primary-600 to-green-400 text-white p-3 rounded-md">
            <SiGoogletasks size={20} />
          </div>
          <div className="">
            <p className="text-xl font-bold dark:text-gray-400">{taskAnalyzes?.completed ?? 0}</p>
            <h5 className="tracking-tight text-gray-500 dark:text-white">completed Tasks</h5>
          </div>
        </div>
        <div className="w-full shadow-lg border-1 border-gray-100 p-3 h-fit flex items-center gap-5 rounded-md px-5">
          <div className="bg-gradient-to-br from-primary-600 to-green-400 text-white p-3 rounded-md">
            <FaArrowTrendUp size={20} />
          </div>
          <div className="">
            <p className="text-xl font-bold dark:text-gray-400">{taskAnalyzes?.progress ?? 0}</p>
            <h5 className="tracking-tight text-gray-500 dark:text-white">completed Tasks</h5>
          </div>
        </div>
      </section>
      <section className="my-3 shadow-lg p-5 border border-gray-100">
        <p className="text-2xl my-2 font-semibold">Progress:</p>
        <Progress className="*:bg-gradient-to-br *:from-primary-600 *:to-green-400" progress={taskAnalyzes.progress} />
      </section>
    </div>
  );
};

export default HomePage;
