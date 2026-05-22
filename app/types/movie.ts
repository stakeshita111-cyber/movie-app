import { TmdbMovie, TmdbGenre } from "./tmdb";

export interface Movie {
  id: string; // TMDBのIDがnumber型なのでstringに変換
  title: string;
  releaseDate: string;
  rating: number; // 0.0 ~ 5.0
  posterUrl: string;
  genre: string[]; // ジャンルIDではなくジャンル名
  overview: string;
}

/**
 * TmdbMovieオブジェクトをMovieオブジェクトに変換するヘルパー関数
 * @param tmdbMovie TMDB APIから取得した映画データ
 * @param genres TMDBから取得したジャンルリスト (idとnameのマップ)
 * @returns Movieオブジェクト
 */
export function convertTmdbMovieToMovie(tmdbMovie: TmdbMovie, genres: TmdbGenre[]): Movie {
  const genreNames = tmdbMovie.genre_ids
    .map(genreId => genres.find(g => g.id === genreId)?.name)
    .filter((name): name is string => name !== undefined); // undefinedを除外

  return {
    id: tmdbMovie.id.toString(),
    title: tmdbMovie.title,
    releaseDate: tmdbMovie.release_date,
    rating: tmdbMovie.vote_average / 2, // 10点満点から5点満点に変換
    posterUrl: tmdbMovie.poster_path ? `https://image.tmdb.org/t/p/w500${tmdbMovie.poster_path}` : "https://via.placeholder.com/500x750?text=No+Image",
    genre: genreNames,
    overview: tmdbMovie.overview,
  };
}
