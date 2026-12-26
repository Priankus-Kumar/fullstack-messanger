import { useContext } from "react";
import useApi from "../config/Backendapi";
import { Mystore } from "../Context/MyStore";
import { useForm } from "react-hook-form";

export function registerHook(){
     const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { setAccessToken, accesstoken, setUser } = useContext(Mystore);
  const api = useApi();

  const RegisterSubmit = async (data) => {
    const res = await api.post("/auth/register", data);
    setAccessToken(res.data.data.accesstoken);
    setUser(res.data.data.NewUser);
    reset();
  };

  return {
    register,
    handleSubmit,
    reset,
    RegisterSubmit,
    errors,
  };
}