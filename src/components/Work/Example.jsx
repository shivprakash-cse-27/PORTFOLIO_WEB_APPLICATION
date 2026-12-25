import React from "react";
import { creations } from "../../constants";

export default function Example() {
  return (
    <div>
      <h3 className="text-2xl sm:text-3xl font-extrabold text-white text-center mx-auto">
        My Journey in Tech
      </h3>

      <div
        className="mx-auto mt-3.5 w-full max-w-[260px] h-[3px] rounded-full"
        style={{
          background: "linear-gradient(to right, #60A5FA, #A78BFA, #FF8577)",
        }}
      />

      <p className="text-sm text-slate-400 text-center mt-3 max-w-lg mx-auto">
        A collection of memorable moments from my learning journey, coding experiences, hackathons, team collaborations, and achievements that have shaped my growth as a developer.
      </p>

      {/* Desktop interactive strip */}
      <div className="hidden md:flex items-stretch gap-4 h-[320px] w-full mt-8 mx-auto">
        {creations.map((item) => (
          <div
            key={item.id}
            className="relative group flex-grow transition-all w-44 h-[320px] duration-300 hover:w-full rounded-xl overflow-hidden border border-white/10"
          >
            <img
              className={`h-full w-full object-cover ${item.objectPosition}`}
              src={item.image}
              alt={item.title}
            />
            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250">
              <h4 className="text-lg font-bold leading-snug">{item.title}</h4>
              <p className="text-xs text-slate-200 mt-1 line-clamp-3">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile: 2-col grid */}
      <div className="grid grid-cols-2 gap-3 mt-7 md:hidden">
        {creations.map((item) => (
          <div
            key={item.id}
            className="relative group overflow-hidden rounded-xl aspect-[3/4] border border-white/10"
          >
            <img
              src={item.image}
              alt={item.title}
              className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${item.objectPosition}`}
            />
            <div className="absolute inset-0 flex flex-col justify-end p-3 bg-gradient-to-t from-black/80 via-black/25 to-transparent">
              <h4 className="text-white text-xs font-semibold line-clamp-2">
                {item.title}
              </h4>
              <p className="text-white/75 text-[11px] mt-0.5 line-clamp-2">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
