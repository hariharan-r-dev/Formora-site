"use client";

import { useState } from "react";

const stars = [1, 2, 3, 4, 5];

// An example only: the rating stays in the browser and is never sent.
export default function RatingDemo() {
  const [rating, setRating] = useState(0);
  const [preview, setPreview] = useState(0);
  const filled = preview || rating;

  return (
    <div className="rounded-3xl bg-white px-6 py-14 text-center sm:px-12">
      <p id="rating-question" className="text-3xl font-semibold tracking-tight sm:text-4xl">
        How would you rate us?
      </p>
      <div
        role="group"
        aria-labelledby="rating-question"
        className="mt-8 flex justify-center gap-1 sm:gap-3"
        onMouseLeave={() => setPreview(0)}
      >
        {stars.map((star) => (
          <button
            key={star}
            type="button"
            aria-label={`${star} out of 5 stars`}
            aria-pressed={rating === star}
            onClick={() => setRating(star)}
            onMouseEnter={() => setPreview(star)}
            className="cursor-pointer rounded-lg p-1"
          >
            <svg
              viewBox="0 0 24 24"
              className={`size-11 sm:size-14 ${star <= filled ? "fill-ink" : "fill-none"}`}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1z" />
            </svg>
          </button>
        ))}
      </div>
      <p className="mt-6 min-h-6 text-soft" aria-live="polite">
        {rating ? `Thank you. You chose ${rating} out of 5.` : "Pick a star."}
      </p>
    </div>
  );
}
