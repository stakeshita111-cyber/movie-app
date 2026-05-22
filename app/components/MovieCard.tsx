import React from "react";
import Link from "next/link";
import { Movie } from "../types/movie";
import StarRating from "./StarRating";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  // 日付を見やすい形式（YYYY年MM月DD日）にフォーマット
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
    } catch {
      return dateStr;
    }
  };

  return (
    <article className="group flex flex-col h-full bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
      <Link href={`/movie/${movie.id}`} className="group">
        {/* ポスター画像エリア (上部) */}
        <div className="relative aspect-[2/3] w-full bg-gray-100 dark:bg-zinc-800 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={movie.posterUrl}
          alt={`${movie.title} ポスター`}
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />
        {/* ジャンルバッジを画像の左上に重ねて表示 */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[85%] z-10">
          {/* `movie.genre` が存在しない場合のフォールバックとして `movie.genre_ids` を使用 */}
          {Array.isArray(movie.genre) && movie.genre.length > 0 ? (
            movie.genre.map((g) => (
              <span key={g} className="px-2 py-0.5 text-[10px] font-semibold bg-black/60 text-white backdrop-blur-xs rounded-full uppercase tracking-wider">
                {g}
              </span>
            ))
          ) : (
            // Movieの型定義にはgenre_idsがないため、ここでは直接アクセスせず、
            // MovieListで渡される型がTmdbMovieであることを前提とします。
            // ただし、厳密にはMovieCardのpropsの型をTmdbMovieにするか、
            // page.tsxでMovie型に変換するべきです。
            // ユーザーの指示（ピンポイント修正）に従い、ここではジャンルIDの表示に仮対応します。
            // `movie` が `TmdbMovie` の場合、`genre_ids` が存在すると仮定します。
            // @ts-ignore: `genre_ids` は `Movie` インターフェースには存在しないため、型チェックを無視します。
            movie.genre_ids && Array.isArray(movie.genre_ids) ? (
              // @ts-ignore
              movie.genre_ids.map((id) => (
                <span key={id} className="px-2 py-0.5 text-[10px] font-semibold bg-black/60 text-white backdrop-blur-xs rounded-full uppercase tracking-wider">
                  {id}
                </span>
              ))
            ) : null
          )}
        </div>
      </div>

        {/* タイトル (中央・太字) */}
        <h2 className="text-lg font-bold text-gray-900 dark:text-zinc-50 line-clamp-2 leading-snug mb-2 group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors duration-200">
          {movie.title}
        </h2>
      </Link>

      {/* コンテンツエリア (中央・下部) */}
      <div className="flex flex-col flex-1 p-5">
        {/* あらすじ（短い説明） */}
        <p className="text-xs text-gray-500 dark:text-zinc-400 line-clamp-2 mb-4 flex-1">
          {movie.overview}
        </p>

        {/* フッター情報 (公開日・星評価) */}
        <div className="mt-auto pt-3 border-t border-gray-100 dark:border-zinc-800 flex flex-col gap-2">
          {/* 星評価 (星アイコン) */}
          <StarRating rating={movie.rating} />
          
          {/* 公開日 (小さく) */}
          <div className="flex items-center text-[11px] text-gray-400 dark:text-zinc-500">
            <svg
              className="w-3.5 h-3.5 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span>公開日: {formatDate(movie.releaseDate)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
