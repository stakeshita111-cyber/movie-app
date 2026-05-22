import React from "react";

interface StarRatingProps {
  rating: number; // 0.0 ~ 5.0
  maxStars?: number;
}

export default function StarRating({ rating, maxStars = 5 }: StarRatingProps) {
  // 評価が 0〜maxStars の範囲に収まるようにする
  const clampedRating = Math.max(0, Math.min(maxStars, rating));
  const stars = Array.from({ length: maxStars }, (_, i) => i + 1);

  return (
    <div className="flex items-center gap-1" aria-label={`評価: ${rating} / ${maxStars}`}>
      <div className="flex items-center">
        {stars.map((starIndex) => {
          // この星における塗りつぶし割合を決定する
          // 例: rating = 4.2 のとき
          // starIndex = 4 (4つ目の星) -> 100% 塗りつぶし
          // starIndex = 5 (5つ目の星) -> 20% 塗りつぶし
          // starIndex = 6 (6つ目の星) -> 0% 塗りつぶし
          const diff = clampedRating - (starIndex - 1);
          let fillPercent = 0;
          if (diff >= 1) {
            fillPercent = 100;
          } else if (diff > 0) {
            fillPercent = Math.round(diff * 100);
          }

          // グラデーションの一意なIDを作成
          const gradientId = `star-grad-${starIndex}-${clampedRating.toString().replace(".", "-")}`;

          return (
            <svg
              key={starIndex}
              className="w-5 h-5 transition-transform hover:scale-110"
              viewBox="0 0 24 24"
              fill={fillPercent === 100 ? "#F59E0B" : fillPercent === 0 ? "#E5E7EB" : `url(#${gradientId})`}
              xmlns="http://www.w3.org/2000/svg"
            >
              {fillPercent > 0 && fillPercent < 100 && (
                <defs>
                  <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset={`${fillPercent}%`} stopColor="#F59E0B" />
                    <stop offset={`${fillPercent}%`} stopColor="#E5E7EB" />
                  </linearGradient>
                </defs>
              )}
              <path
                d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                className={fillPercent === 0 ? "text-gray-200 dark:text-zinc-700 fill-current" : ""}
              />
            </svg>
          );
        })}
      </div>
      <span className="ml-1 text-sm font-semibold text-amber-500 dark:text-amber-400">
      {rating !== undefined && rating !== null ? Number(rating).toFixed(1) : "0.0"}
      </span>
    </div>
  );
}
