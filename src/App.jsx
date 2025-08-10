import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import LoginPage from "./components/Login-Page/Login-Page";
import RegisterPage from "./components/Register-Page/Register-Page";
import HomePage from "./components/Home-Page/Home-Page";
import TasksPage from "./components/Tasks-Page/Tasks-Page";

const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/tasks",
        element: <TasksPage />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },
]);
const App = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default App;
