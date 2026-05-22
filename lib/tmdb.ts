import { TmdbApiResponse, TmdbGenreApiResponse, TmdbMovie } from "../app/types/tmdb";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500"; // ポスター画像の取得用

const API_KEY = process.env.TMDB_API_KEY; // .env.localからAPIキーを取得

if (!API_KEY) {
  throw new Error("TMDB_API_KEY is not defined in .env.local");
}

async function fetchFromTmdb<T>(path: string): Promise<T> {
  const response = await fetch(`${TMDB_BASE_URL}${path}?api_key=${API_KEY}&language=ja-JP`, {
    next: { revalidate: 3600 } // 1時間キャッシュ
  });

  if (!response.ok) {
    throw new Error(`TMDB API request failed: ${response.statusText}`);
  }

  return response.json();
}

export async function getPopularMovies(): Promise<TmdbMovie[]> {
  const data = await fetchFromTmdb<TmdbApiResponse>("/movie/popular");
  return data.results;
}

export async function getMovieGenres(): Promise<TmdbGenreApiResponse> {
  const data = await fetchFromTmdb<TmdbGenreApiResponse>("/genre/movie/list");
  return data;
}

export function getImageUrl(path: string | null): string {
  if (!path) {
    return "https://via.placeholder.com/500x750?text=No+Image"; // 画像がない場合のプレースホルダー
  }
  return `${TMDB_IMAGE_BASE_URL}${path}`;
}
