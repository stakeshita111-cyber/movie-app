import React from 'react';

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function MovieDetailPage({ params }: Props) {
  const { id } = await params;

  const response = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?language=ja-JP`,
    {
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
        accept: 'application/json',
      },
    }
  );

  const movie = await response.json();

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold">{movie.title || "読み込み中..."}</h1>
      <p className="mt-4">{movie.overview}</p>
    </div>
  );
}
