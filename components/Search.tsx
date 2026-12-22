"use client";
import { useState } from "react";
import { Search as Lens, Sparkles } from "lucide-react";
export default function Search() {
  const [mode, setMode] = useState("Buy");
  return (
    <form className="search" action="/#projects" method="get" role="search">
      <div className="modes">
        {["Buy", "Rent", "AI"].map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={mode === tab}
            onClick={() => setMode(tab)}
          >
            {tab}
            {tab === "AI" && <Sparkles size={21} />}
          </button>
        ))}
      </div>
      <input type="hidden" name="mode" value={mode} />
      <div className="fields">
        <label>
          Type
          <select name="type">
            <option>Residential</option>
            <option>Commercial</option>
          </select>
        </label>
        <label>
          {mode === "AI" ? "Describe your home" : "Where"}
          <span>
            <Lens size={22} />
            <input
              name="q"
              placeholder={
                mode === "AI"
                  ? "Try 3 BHK in Gurgaon (keyword demo)"
                  : "Search by location, project, builder, PIN code, or ask AI..."
              }
            />
            <Sparkles size={18} />
          </span>
        </label>
        <button className="button" type="submit">
          {mode === "Rent" ? "Browse Rentals" : "Browse Properties"}
        </button>
      </div>
    </form>
  );
}
