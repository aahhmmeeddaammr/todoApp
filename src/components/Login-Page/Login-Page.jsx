import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import imgLogin from "../../assets/Tablet login-amico.png";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { API_BASEURL } from "../../lib/api";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContextProvider";
const LoginPage = () => {
  const navigate = useNavigate();
  const { setToken } = useContext(AuthContext);
  const loginSchema = z.object({
    password: z.string().regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*\W).{8,}$/, "in-valid password format"),
    email: z.email(),
  });
  const { register, handleSubmit, formState } = useForm({
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });
  const login = (values) => {
    axios
      .post(`${API_BASEURL}/auth/login`, values)
      .then(({ data }) => {
        toast.success("login successfully");
        console.log();
        setToken(data.token);
        localStorage.setItem("token", data.token);
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.response.data.Data);
      });
  };
  return (
    <div className="grid md:grid-cols-2">
      <div className="col-span-1 max-md:hidden">
        <img src={imgLogin} className="w-10/12" alt="" />
      </div>
      <div className="col-span-1 flex justify-center items-center">
        <form onSubmit={handleSubmit(login)} className="flex max-w-md flex-col gap-4 w-9/12 shadow p-3 rounded-md">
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
          <Button type="submit">Login</Button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
