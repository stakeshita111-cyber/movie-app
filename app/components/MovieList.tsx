"use client";

import React, { useState, useMemo } from "react";
import { Movie } from "../types/movie";
import MovieCard from "./MovieCard";

interface MovieListProps {
  movies: Movie[];
}

export default function MovieList({ movies }: MovieListProps) {
  const [selectedGenre, setSelectedGenre] = useState<string>("すべて");

  // 重複のない全ジャンルのリストを動的に作成
  const genres = useMemo(() => {
    const allGenres = movies.flatMap((movie) => movie.genre);
    return ["すべて", ...Array.from(new Set(allGenres))];
  }, [movies]);

  // 選択されたジャンルに基づいて映画をフィルタリング
  const filteredMovies = useMemo(() => {
    if (selectedGenre === "すべて") {
      return movies;
    }
    return movies.filter((movie) => movie.genre.includes(selectedGenre));
  }, [movies, selectedGenre]);

  return (
    <div className="w-full flex flex-col gap-8">
      {/* ジャンルフィルターセクション (横スクロール可能でモバイルでも崩れない設計) */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
          ジャンルで絞り込む
        </span>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          {genres.map((genre, index) => {
            const isActive = selectedGenre === genre;
            return (
              <button
                key={`${genre}-${index}`}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-amber-500 text-white shadow-md shadow-amber-500/20"
                    : "bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 hover:bg-gray-200 dark:hover:bg-zinc-700"
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>
      </div>

      {/* 映画数表示 */}
      <div className="flex justify-between items-center text-sm text-gray-500 dark:text-zinc-400">
        <p>
          表示中: <span className="font-bold text-gray-900 dark:text-zinc-100">{filteredMovies.length}</span> 件の映画
        </p>
        {selectedGenre !== "すべて" && (
          <button
            onClick={() => setSelectedGenre("すべて")}
            className="text-amber-500 hover:text-amber-600 font-medium text-xs cursor-pointer"
          >
            フィルターをクリア
          </button>
        )}
      </div>

      {/* 映画カード一覧グリッド (モバイルでは1列、画面幅に応じて最大4列) */}
      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredMovies.map((movie) => (
            <div
              key={movie.id}
              className="transition-all duration-500 animate-in fade-in slide-in-from-bottom-4 duration-300"
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-gray-200 dark:border-zinc-800 rounded-2xl">
          <svg
            className="w-12 h-12 text-gray-400 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="text-gray-500 dark:text-zinc-400 font-medium">
            該当する映画が見つかりませんでした。
          </p>
        </div>
      )}
    </div>
  );
}
