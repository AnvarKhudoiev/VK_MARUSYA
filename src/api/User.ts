import { z } from "zod";
import { FetchHeader } from "../utils/FetchHeaders";
import { validateResponse } from "./ValidateResponse";

export const UserSchema = z.object({
  name: z.string(),
  surname: z.string(),
  email: z.string(),
  favorites: z.array(z.string()),
});

export type User = z.infer<typeof UserSchema>;

export type UseAuthUser = {
  favorites: string[];
  surname: string;
  name: string;
  email: string;
};

type RegisterForm = {
  name: string;
  surname: string;
  email: string;
  password: string;
};

type LoginForm = {
  email: string;
  password: string;
};

export function registerUser({
  name,
  surname,
  email,
  password,
}: RegisterForm): Promise<{ name: string; email: string; surname: string }> {
  return fetch("https://cinemaguide.skillbox.cc/user", {
    method: "POST",
    headers: FetchHeader,
    body: JSON.stringify({ name, surname, email, password }),
  })
    .then((res) => {
      if (!res.ok) {
        return res.text().then((text) => {
          throw new Error(text || "Ошибка при регистрации");
        });
      }
      return res.json();
    })
    .then((data) => {
      return { name: data.name, surname: data.surname, email: data.email };
    });
}

export function loginUser({
  email,
  password,
}: LoginForm): Promise<{ token: string; email: string }> {
  return fetch("https://cinemaguide.skillbox.cc/auth/login", {
    method: "POST",
    headers: FetchHeader,
    body: JSON.stringify({ email, password }),
    credentials: "include",
  })
    .then((res) => {
      if (!res.ok) {
        return res.text().then((text) => {
          throw new Error(text || "Ошибка при входе");
        });
      }
      return res.json();
    })
    .then((data) => {
      if (!data.result) {
        throw new Error("Неверный логин или пароль");
      }

      return {
        token: data.token,
        email: data.email,
      };
    });
}
export function logoutUser(): Promise<void> {
  return fetch("https://cinemaguide.skillbox.cc/auth/logout", {
    method: "GET",
    credentials: "include",
  })
    .then(validateResponse)
    .then(() => undefined);
}

export function profileUser(): Promise<UseAuthUser> {
  return fetch("https://cinemaguide.skillbox.cc/profile", {
    method: "GET",
    credentials: "include",
  })
    .then((res) => {
      if (!res.ok) throw new Error("Ошибка при получении профиля");
      return res.json();
    })
    .then((data) => {
      return {
        favorites: data.favorites || [],
        surname: data.surname,
        name: data.name,
        email: data.email,
      };
    });
}
