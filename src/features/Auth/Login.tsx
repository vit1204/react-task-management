import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { data } from "react-router";

interface FormValues {
  username: string;
  password: string;
}

function Login() {
  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      username: "",
      password: "",
    },
  });

  return (
    <>
      <h1>Login page</h1>

      <Label>Username</Label>
      <Input type="text" placeholder="Username" {...register("username")} />

      <Label>Password</Label>
      <Input type="password" placeholder="Password" {...register("password")} />
    </>
  );
}

export default Login;
