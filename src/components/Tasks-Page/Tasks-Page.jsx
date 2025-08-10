import { useContext, useEffect, useState } from "react";
import {
  Button,
  Modal,
  ModalBody,
  ModalHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
  Textarea,
  TextInput,
} from "flowbite-react";
import { TaskContext } from "../../context/TasksContextProvider";
import axios from "axios";
import { API_BASEURL } from "../../lib/api";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const TasksPage = () => {
  const { tasks, getUserTasks } = useContext(TaskContext);
  const [openModal, setOpenModal] = useState(false);
  const [taskToUpdate, setTaskToUpdate] = useState();
  const handleFinalizeTask = (id) => {
    axios
      .patch(
        `${API_BASEURL}/task/finalize-task/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      )
      .then(({ data }) => {
        getUserTasks();
        console.log(data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  useEffect(() => {
    getUserTasks();
  }, []);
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
  const handleUpdateTask = (values) => {
    axios
      .put(`${API_BASEURL}/task/update-task/${taskToUpdate.id}`, values, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(() => {
        getUserTasks();
        setOpenModal(false);
        setTaskToUpdate(null);
      });
  };
  const handleDeleteTask = (id) => {
    axios
      .delete(`${API_BASEURL}/task/delete-task/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(() => {
        getUserTasks();
      });
  };
  useEffect(() => {
    form.reset({
      Title: taskToUpdate?.Title ?? "",
      Description: taskToUpdate?.Description ?? "",
    });
  }, [taskToUpdate, form]);
  return (
    <div className="w-10/12 mx-auto my-5">
      <Table>
        <TableHead>
          <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
            <TableHeadCell>Id</TableHeadCell>
            <TableHeadCell>Name</TableHeadCell>
            <TableHeadCell>Description</TableHeadCell>
            <TableHeadCell>Actions</TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody className="divide-y">
          {tasks.map((task) => {
            return (
              <TableRow key={task.id} className={`${task.Done ? "bg-green-200" : "bg-white"} dark:border-gray-700 dark:bg-gray-800`}>
                <TableCell>{task.id}</TableCell>
                <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">{task.Title}</TableCell>
                <TableCell>{task.Description}</TableCell>
                <TableCell className="flex gap-5">
                  <Button
                    color={"green"}
                    onClick={() => {
                      setTaskToUpdate(task);

                      setOpenModal(true);
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    color={"red"}
                    onClick={() => {
                      handleDeleteTask(task.id);
                    }}
                  >
                    delete
                  </Button>
                  <Button
                    onClick={() => {
                      handleFinalizeTask(task.id);
                    }}
                    className="font-medium text-white  dark:text-primary-500"
                  >
                    finalize
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <Modal dismissible show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Edit Task</ModalHeader>
        <ModalBody>
          <form onSubmit={handleSubmit(handleUpdateTask)} action="">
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
            <div className="my-5 flex gap-4">
              <Button type="submit">Create</Button>
              <Button type="submit" color={"red"}>
                Decline
              </Button>
            </div>
          </form>
        </ModalBody>
      </Modal>
    </div>
  );
};

export default TasksPage;
