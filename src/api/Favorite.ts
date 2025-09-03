import { z } from "zod";
import { MovieSchema } from "./Movie";

const favoritesSchema = z.array(MovieSchema);
export type favoritesType = z.infer<typeof favoritesSchema>;

export function getFavorites(): Promise<favoritesType> {
  return fetch("https://cinemaguide.skillbox.cc/favorites", {
      method: "GET",
      credentials:'include'
  })
    .then((res) => {
      if (!res.ok) throw new Error("Ошибка при получении фильма");
      return res.json();
    })
    .then((data) => favoritesSchema.parse(data));
}

export function postFavorites(id: number): Promise<void> {
  console.log("Отправляю ID:", id); 
  return fetch("https://cinemaguide.skillbox.cc/favorites", {
    method: "POST",
    headers:  {'Content-Type': 'application/x-www-form-urlencoded'},
    credentials: "include",
    body: new URLSearchParams({ id: id.toString() }).toString(), 
  })
  .then((res) => {
    if (!res.ok) {
      return res.text().then((text) => {
        throw new Error(`Ошибка при добавлении в избранное: ${text}`);
      });
    }
  })
  .then(() => undefined)
  .catch(error => {
    console.error("Ошибка в запросе:", error);
    throw error;
  });
}

export function deleteFavorites(id: number): Promise<void> {
  return fetch(`https://cinemaguide.skillbox.cc/favorites/${id}`, {
    method: "DELETE",
    headers: {'Content-Type': 'application/json',},
    credentials: 'include',
    body: JSON.stringify({ id }),
  }).then((res) => {
    if (!res.ok) {
      throw new Error("Ошибка при удалении из избранного");
    }
  });
}