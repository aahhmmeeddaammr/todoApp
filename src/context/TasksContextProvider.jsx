import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import { API_BASEURL } from "../lib/api";
export const TaskContext = createContext();
const TasksContextProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [taskAnalyzes, setTaskAnalyzes] = useState({});
  const getUserTasks = () => {
    axios
      .get(`${API_BASEURL}/task/get-all`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(({ data }) => {
        console.log(data.Data);

        setTasks(data.Data);
      });
  };
  useEffect(() => {
    const newAnalyzes = {
      completed: 0,
      progress: 0,
    };
    tasks.forEach((task) => {
      if (task.Done) {
        newAnalyzes.completed += 1;
      }
    });
    newAnalyzes.progress = (newAnalyzes.completed / tasks.length) * 100;
    setTaskAnalyzes(newAnalyzes);
  }, [tasks]);
  return <TaskContext.Provider value={{ tasks, setTasks, getUserTasks, taskAnalyzes }}>{children}</TaskContext.Provider>;
};

export default TasksContextProvider;
