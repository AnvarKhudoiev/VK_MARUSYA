import { z } from "zod";

export const MovieSchema = z.object({
  id: z.number(),
  title: z.string(),
  originalTitle: z.string(),
  language: z.string(),
  releaseYear: z.number().nullable(),
  releaseDate: z.string().nullable(),
  genres: z.array(z.string()),
  plot: z.string(),
  runtime: z.number(),

  budget: z.preprocess(
    (val) => (val === null ? null : Number(val)),
    z.number().nullable()
  ),
  revenue: z.preprocess(
    (val) => (val === null ? null : Number(val)),
    z.number().nullable()
  ),

  homepage: z.string(),
  status: z.string(),
  posterUrl: z.string().nullable(),
  backdropUrl: z.string().url().nullable(),
  trailerUrl: z.string(),
  trailerYouTubeId: z.string(),
  tmdbRating: z.number(),
  searchL: z.string(),
  keywords: z.array(z.any()),
  countriesOfOrigin: z.array(z.any()),
  languages: z.array(z.any()),
  cast: z.array(z.any()),
  director: z.string().nullable(),
  production: z.string().nullable(),
  awardsSummary: z.any().nullable(),
});

const GenresSchema = z.array(z.string());

export type Genres = z.infer<typeof GenresSchema>;

const MoviesSchema = z.array(MovieSchema);

export type MoviesType = z.infer<typeof MoviesSchema>;
export type MovieType = z.infer<typeof MovieSchema>;

export function randomMovie(): Promise<MovieType> {
  return fetch("https://cinemaguide.skillbox.cc/movie/random")
    .then((res) => {
      if (!res.ok) throw new Error("Ошибка при получении фильма");
      return res.json();
    })
    .then((data) => MovieSchema.parse(data));
}

export function Movies(): Promise<MoviesType> {
  return fetch("https://cinemaguide.skillbox.cc/movie")
    .then((res) => {
      if (!res.ok) throw new Error("Ошибка при получении фильма");
      return res.json();
    })
    .then((data) => MoviesSchema.parse(data));
}

export function TopTenMovies(): Promise<MoviesType> {
  return fetch("https://cinemaguide.skillbox.cc/movie/top10")
    .then((res) => {
      if (!res.ok) throw new Error("Ошибка при получении фильма");
      return res.json();
    })
    .then((data) => MoviesSchema.parse(data));
}

export function getMovieById(id: number): Promise<MovieType> {
  return fetch(`https://cinemaguide.skillbox.cc/movie/${id}`)
    .then((res) => {
      if (!res.ok) throw new Error("Ошибка при получении фильма");
      return res.json();
    })
    .then((data) => MovieSchema.parse(data));
}

export function getGenres(): Promise<Genres> {
  return fetch("https://cinemaguide.skillbox.cc/movie/genres")
    .then((res) => {
      if (!res.ok) throw new Error("Ошибка при получении фильма");
      return res.json();
    })
    .then((data) => GenresSchema.parse(data));
}
