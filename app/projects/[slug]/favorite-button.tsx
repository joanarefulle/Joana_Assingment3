
"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      onClick={() => setIsFavorite(!isFavorite)}
      className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}
