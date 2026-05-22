import React from 'react';
import MovieList from './components/MovieList';
import { convertTmdbMovieToMovie, Movie } from './types/movie';
import { TmdbGenreApiResponse } from './types/tmdb';

// TMDBから映画一覧を取得するServer Component用の関数
async function getMovies(): Promise<Movie[]> {
  const accessToken = process.env.TMDB_READ_ACCESS_TOKEN;

  if (!accessToken) {
    throw new Error("TMDB_READ_ACCESS_TOKEN is not defined in .env.local");
  }

  const [movieRes, genreRes] = await Promise.all([
    fetch(`https://api.themoviedb.org/3/movie/popular?language=ja-JP&page=1`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: 'no-store',
    }),
    fetch(`https://api.themoviedb.org/3/genre/movie/list?language=ja-JP`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: 'no-store',
    }),
  ]);

  if (!movieRes.ok) {
    throw new Error('映画データの取得に失敗しました');
  }
  if (!genreRes.ok) {
    throw new Error('ジャンルデータの取得に失敗しました');
  }

  const movieData = await movieRes.json();
  const genreData: TmdbGenreApiResponse = await genreRes.json();

  return movieData.results.map((movie: any) =>
    convertTmdbMovieToMovie(movie, genreData.genres)
  );
}

export default async function HomePage() {
  const movies = await getMovies();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">シネマ・ライブラリ</h1>
        <p className="text-gray-500 mt-2">TMDB APIから取得した、今世界で人気の上映作品一覧です。</p>
      </header>

      <MovieList movies={movies} />
    </div>
  );
}
