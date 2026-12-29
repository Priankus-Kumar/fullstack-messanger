import { useContext } from "react";
import useApi from "../config/Backendapi";
import { Mystore } from "../Context/MyStore";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

export function useRegisterHook() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { setAccessToken, setUser } = useContext(Mystore);
  const api = useApi();
  const navigate = useNavigate();

  const RegisterSubmit = async (data) => {
    const res = await api.post("/auth/register", data);
    setAccessToken(res.data.data.accesstoken);
    setUser(res.data.data.NewUser);
    // console.log(res);
    if(res.status===201){
      navigate("/login")
    }
    reset();
  };

  const LoginSubmit = async (data) => {
    const res = await api.post("/auth/login", data);
    const loginData = res.data.data.User;
    setAccessToken(loginData.accesstoken);
    setUser(loginData.isUserExist);
    reset();
    if (res.status === 200) {
      navigate("/inbox");
    }
  };
  return {
    register,
    handleSubmit,
    reset,
    RegisterSubmit,
    setAccessToken,
    setUser,
    errors,
    LoginSubmit,
  };
}
