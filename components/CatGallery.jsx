"use client";

import { useState } from "react";
import CatPortrait from "./CatPortrait";
import { catMoods, cats } from "@/lib/data";

export default function CatGallery() {
  const [mood, setMood] = useState("All");
  const shown = mood === "All" ? cats : cats.filter((c) => c.mood === mood);

  return (
    <>
      <div className="chips" role="group" aria-label="Filter cats by personality">
        {catMoods.map((m) => (
          <button
            key={m}
            type="button"
            className={`chip ${mood === m ? "is-active" : ""}`}
            aria-pressed={mood === m}
            onClick={() => setMood(m)}
          >
            {m}
          </button>
        ))}
      </div>
      <p className="muted cat-count" aria-live="polite">
        Showing {shown.length} of {cats.length} cats
      </p>

      <ul className="cat-grid">
        {shown.map((c) => (
          <li key={c.name} className="cat-card">
            <div className="cat-art">
              <CatPortrait name={c.name} {...c.look} />
            </div>
            <div className="cat-body">
              <div className="cat-head">
                <h3>{c.name}</h3>
                <span className="tag">{c.mood}</span>
              </div>
              <p className="cat-breed">{c.breed} · {c.age}</p>
              <p>{c.bio}</p>
              <p className="cat-fav"><span aria-hidden="true">📍</span> Favourite spot: {c.favourite}</p>
              <p className={`cat-status ${c.adoptable ? "is-adoptable" : ""}`}>
                {c.adoptable ? "Looking for a forever home" : "Café resident"}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
