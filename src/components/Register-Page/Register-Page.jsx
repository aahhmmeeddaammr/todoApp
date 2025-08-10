import { useForm } from "react-hook-form";
import imgRegister from "../../assets/Sign up-amico.png";
import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { API_BASEURL } from "../../lib/api";

const RegisterPage = () => {
  const navigate = useNavigate();
  const registerSchema = z.object({
    name: z.string().min(2, "The min length of name is 2 cahrs").max(15, "the max length of name is 15 cahr"),
    password: z.string().regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*\W).{8,}$/, "in-valid password format"),
    email: z.email(),
  });

  const { register, handleSubmit, formState } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    resolver: zodResolver(registerSchema),
  });
  const registerFn = (values) => {
    axios
      .post(`${API_BASEURL}/auth/register`, values)
      .then(() => {
        toast.success("user is registered successfully");
        navigate("/login");
      })
      .catch((error) => {
        toast.error(error.response.data.Data);
      });
  };

  return (
    <div className="grid md:grid-cols-2">
      <div className="col-span-1 max-md:hidden">
        <img src={imgRegister} className="w-10/12" alt="" />
      </div>
      <div className="col-span-1 flex justify-center items-center">
        <form onSubmit={handleSubmit(registerFn)} className="flex max-w-md flex-col gap-4 w-9/12 shadow p-3 rounded-md">
          <div>
            <div className="mb-2 block">
              <Label htmlFor="name">Your name</Label>
            </div>
            <TextInput id="name" type="text" placeholder="Ahmed..." {...register("name")} />
          </div>
          {formState.touchedFields.name && formState.errors?.name?.message ? (
            <p className="bg-red-200 border-1 border-red-600 p-2 rounded-md text-red-600">{formState.errors?.name?.message}</p>
          ) : (
            ""
          )}
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email1">Your email</Label>
            </div>
            <TextInput id="email1" type="text" placeholder="name@flowbite.com" {...register("email")} />
          </div>
          {formState.touchedFields.email && formState.errors?.email?.message ? (
            <p className="bg-red-200 border-1 border-red-600 p-2 rounded-md text-red-600">{formState.errors?.email?.message}</p>
          ) : (
            ""
          )}
          <div>
            <div className="mb-2 block">
              <Label htmlFor="password1">Your password</Label>
            </div>
            <TextInput id="password1" type="password" {...register("password")} />
          </div>
          {formState.touchedFields.password && formState.errors?.password?.message ? (
            <p className="bg-red-200 border-1 border-red-600 p-2 rounded-md text-red-600">{formState.errors?.password?.message}</p>
          ) : (
            ""
          )}
          <div className="flex items-center gap-2">
            <Checkbox id="remember" />
            <Label htmlFor="remember">Remember me</Label>
          </div>
          <Button type="submit">Register</Button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
