import { notFound } from 'next/navigation';
import { TmdbMovie } from '../../types/tmdb';

interface MoviePageProps {
  params: Promise<{
    id: string;
  }>;
}

async function getMovie(id: string): Promise<TmdbMovie> {
  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
  if (!apiKey) {
    throw new Error('NEXT_PUBLIC_TMDB_API_KEY is not defined');
  }

  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?language=ja-JP&api_key=${apiKey}`,
    {
      cache: 'no-store',
    }
  );

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('映画詳細の取得に失敗しました');
  }

  const movie: TmdbMovie = await res.json();
  if (!movie || !movie.id) {
    notFound();
  }

  return movie;
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const movie = await getMovie(id);
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <main className="min-h-screen bg-zinc-100 dark:bg-zinc-950 text-gray-900 dark:text-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl bg-white dark:bg-zinc-900 shadow-xl overflow-hidden ring-1 ring-black/5 dark:ring-white/10">
        <div className="grid gap-8 lg:grid-cols-[420px_minmax(0,1fr)] p-6 lg:p-10">
          <div className="relative overflow-hidden rounded-3xl bg-zinc-100 dark:bg-zinc-800">
            <img
              src={posterUrl}
              alt={`${movie.title} ポスター`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <section className="flex flex-col justify-between">
            <div>
              <p className="text-sm text-amber-600 font-semibold uppercase tracking-[0.3em] mb-3">
                映画詳細
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {movie.title}
              </h1>
              <div className="mt-4 flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400">
                <p>公開日: {movie.release_date || '未定'}</p>
                <p>評価: {movie.vote_average?.toFixed(1)} / 10</p>
                <p>言語: {movie.original_language?.toUpperCase()}</p>
              </div>

              <div className="mt-8 text-base leading-7 text-gray-700 dark:text-gray-300 space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">あらすじ</h2>
                  <p>{movie.overview || '概要情報がありません。'}</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
