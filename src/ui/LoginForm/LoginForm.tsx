import "./style.css";
import './media.css';
import AuthMa from "/auth__icon-ma.svg";
import CloseIcon from "../../assets/image/auth_ics.svg";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { loginUser, logoutUser } from "../../api/User";
import { queryClient } from "../../api/queryClient";
import { Loader } from "../Loader";
import { useEffect } from "react";
import { preloadImage } from "../../utils/preloadImg";

interface LoginFormProps {
  isOpen: boolean;
  onClose: () => void;
  onRegister: () => void;
}

const MIN_PASSWORD_LENGTH = 8;

const LoginFormSchema = z.object({
  email: z.email("Введите корректный email").nonempty("Email обязателен"),
  password: z
    .string()
    .min(
      MIN_PASSWORD_LENGTH,
      `Пароль должен быть не менее ${MIN_PASSWORD_LENGTH} символов`
    )
    .nonempty("Пароль обязателен"),
});

type LoginFormUser = z.infer<typeof LoginFormSchema>;

function LoginForm({ isOpen, onClose, onRegister }: LoginFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginFormUser>({
    resolver: zodResolver(LoginFormSchema),
  });

  useEffect(() => {
    preloadImage(AuthMa)
  },[])

  const logoutMutation = useMutation({
    mutationFn: logoutUser,
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      window.location.href = "/";
    },
    onError(error) {
      console.error("Ошибка выхода:", error);
    },
  });

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess(data) {

      const sessionDuration = 60 * 60 * 1000;
      const logoutTime = Date.now() + sessionDuration;

      localStorage.setItem(
        "auth",
        JSON.stringify({
          token: data.token,
          email: data.email,
          expiresAt: logoutTime,
        })
      )

      setTimeout(() => {
        localStorage.removeItem("auth");
        queryClient.clear();
        logoutMutation.mutate();
        window.location.href = "/";
      }, sessionDuration);


      queryClient.invalidateQueries({ queryKey: ["profile"] });
      onClose();
    },
    onError(error: Error) {
      console.log(error.message);
    },
  });

  const onSubmit = (data: { email: string; password: string }) => {
    loginMutation.mutate(data);
    reset();
  };

  if (!isOpen) return null;
  return (
    <div className="login__overlay">
      <div className="login flex">
        <div className="login__content">
          <picture>
            <source srcSet={AuthMa} type="image/webp" />
            <img src={AuthMa} loading="lazy" alt="Marusya icon" className="login__auth-ma" />
          </picture>
          <form className="login__form flex" onSubmit={handleSubmit(onSubmit)}>
            <div className="login__icon-content">
              <svg
                width="24"
                height="25"
                viewBox="0 0 24 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="login__input-icon"
              >
                <path
                  d="M21 3.75C21.5523 3.75 22 4.19772 22 4.75V20.7566C22 21.3052 21.5447 21.75 21.0082 21.75H2.9918C2.44405 21.75 2 21.3051 2 20.7566V19.75H20V8.05L12 15.25L2 6.25V4.75C2 4.19772 2.44772 3.75 3 3.75H21ZM8 15.75V17.75H0V15.75H8ZM5 10.75V12.75H0V10.75H5ZM19.5659 5.75H4.43414L12 12.5593L19.5659 5.75Z"
                  fill="black"
                  fillOpacity="0.4"
                />
              </svg>
              <input
                className="login__input"
                type="email"
                placeholder="Электронная почта"
                {...register("email")}
              />
            </div>
            <div className="login__icon-content login-password">
              <svg
                width="24"
                height="25"
                viewBox="0 0 24 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="login__input-icon"
              >
                <path
                  d="M12.917 13.75C12.441 16.5877 9.973 18.75 7 18.75C3.68629 18.75 1 16.0637 1 12.75C1 9.43629 3.68629 6.75 7 6.75C9.973 6.75 12.441 8.91229 12.917 11.75H23V13.75H21V17.75H19V13.75H17V17.75H15V13.75H12.917ZM7 16.75C9.20914 16.75 11 14.9591 11 12.75C11 10.5409 9.20914 8.75 7 8.75C4.79086 8.75 3 10.5409 3 12.75C3 14.9591 4.79086 16.75 7 16.75Z"
                  fill="black"
                  fillOpacity="0.4"
                />
              </svg>

              <input
                className="login__input"
                type="password"
                placeholder="Пароль"
                {...register("password")}
              />
              {(errors.password || errors.email || loginMutation.isError) && (
                <p className="loginForm__error">
                  {loginMutation.error?.message}
                  Такого сочетания электропочты и&nbsp;пароля
                  в&nbsp;регистратуре нет
                </p>
              )}
            </div>
            <div className="login__btn-cont">
              <button className="login__btn-enter" type="submit" disabled={loginMutation.isPending}>
                {loginMutation.isPending ? <Loader size={10} /> : 'Войти'}
              </button>

              <button className="login__btn-register" onClick={onRegister}>
                Регистрация
              </button>
            </div>
          </form>
        </div>
        <img
          src={CloseIcon}
          alt="close icon"
          className="login__close"
          onClick={onClose}
        />
      </div>
    </div>
  );
}

export default LoginForm;
