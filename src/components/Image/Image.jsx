import React from "react";
import profileImage from "../../assets/shiv.jpg";

const GitHubIcon = () => (
  <svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path fillRule="evenodd" d="M12.006 2a9.847 9.847 0 0 0-6.484 2.44 10.32 10.32 0 0 0-3.393 6.17 10.48 10.48 0 0 0 1.317 6.955 10.045 10.045 0 0 0 5.4 4.418c.504.095.683-.223.683-.494 0-.245-.01-1.052-.014-1.908-2.78.62-3.366-1.21-3.366-1.21a2.711 2.711 0 0 0-1.11-1.5c-.907-.637.07-.621.07-.621.317.044.62.163.885.346.266.183.487.426.647.71.135.253.318.476.538.655a2.079 2.079 0 0 0 2.37.196c.045-.52.27-1.006.635-1.37-2.219-.259-4.554-1.138-4.554-5.07a4.022 4.022 0 0 1 1.031-2.75 3.77 3.77 0 0 1 .096-2.713s.839-.275 2.749 1.05a9.26 9.26 0 0 1 5.004 0c1.906-1.325 2.74-1.05 2.74-1.05.37.858.406 1.828.101 2.713a4.017 4.017 0 0 1 1.029 2.75c0 3.939-2.339 4.805-4.564 5.058a2.471 2.471 0 0 1 .679 1.897c0 1.372-.012 2.477-.012 2.814 0 .272.18.592.687.492a10.05 10.05 0 0 0 5.388-4.421 10.473 10.473 0 0 0 1.313-6.948 10.32 10.32 0 0 0-3.39-6.165A9.847 9.847 0 0 0 12.007 2Z" clipRule="evenodd" />
  </svg>
);

const LinkedInIcon = () => (
  <svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path fillRule="evenodd" d="M12.51 8.796v1.697a3.738 3.738 0 0 1 3.288-1.684c3.455 0 4.202 2.16 4.202 4.97V19.5h-3.2v-5.072c0-1.21-.244-2.766-2.128-2.766-1.827 0-2.139 1.317-2.139 2.676V19.5h-3.19V8.796h3.168ZM7.2 6.106a1.61 1.61 0 0 1-.988 1.483 1.595 1.595 0 0 1-1.743-.348A1.607 1.607 0 0 1 5.6 4.5a1.601 1.601 0 0 1 1.6 1.606Z" clipRule="evenodd" />
    <path d="M7.2 8.809H4V19.5h3.2V8.809Z" />
  </svg>
);

const TwitterIcon = () => (
  <svg fill="currentColor" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const CodeIcon = () => (
  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const socials = [
  { href: "https://github.com/shivprakash-cse-27",            icon: <GitHubIcon />,   delay: "[transition-delay:0.1s]" },
  { href: "https://www.linkedin.com/in/shiv-prakash-984914324", icon: <LinkedInIcon />, delay: "[transition-delay:0.2s]" },
  { href: "#",                                                  icon: <TwitterIcon />,  delay: "[transition-delay:0.3s]" },
  { href: "#",                                                  icon: <CodeIcon />,     delay: "[transition-delay:0.4s]" },
];

/* ── Card One: image slides up on hover ── */
const CardOne = () => (
  <div className="relative w-[280px] h-[380px] rounded-2xl overflow-hidden shadow-[0_5px_28px_rgba(0,0,0,0.55)] cursor-pointer group">

    {/* Photo layer — slides up */}
    <div className="absolute inset-0 z-20 transition-transform duration-700 ease-in-out group-hover:-translate-y-[110px]">
      <img
        src={profileImage}
        alt="Shiv Prakash"
        className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-40"
      />
    </div>

    {/* Social icons — staggered slide up */}
    <ul className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex gap-2 list-none p-0 m-0">
      {socials.map((s, i) => (
        <li key={i}>
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer"
            className={`flex items-center justify-center w-11 h-11 bg-white text-gray-800 hover:bg-black hover:text-white transition-all duration-300 translate-y-44 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 ${s.delay}`}
          >
            {s.icon}
          </a>
        </li>
      ))}
    </ul>

    {/* Name panel — always visible at bottom */}
    <div className="absolute bottom-0 left-0 w-full h-[100px] bg-white z-10 flex flex-col items-center justify-center">
      <h2 className="text-base font-bold text-gray-900 text-center leading-snug m-0">
        Shiv Prakash
      </h2>
      <span className="text-sm font-normal text-gray-500 mt-1">Software Developer</span>
    </div>
  </div>
);

/* ── Card Two: image flips, name panel slides up ── */
const CardTwo = () => (
  <div className="relative w-[380px] h-[480px] rounded-2xl overflow-hidden shadow-[0_5px_28px_rgba(0,0,0,0.55)] cursor-pointer group bg-gradient-to-br from-indigo-950 to-indigo-400">

    {/* Photo layer — flips on hover */}
    <div className="absolute inset-0 z-20 transition-transform duration-700 ease-in-out group-hover:[transform:rotateY(180deg)]">
      <img
        src={profileImage}
        alt="Shiv Prakash"
        className="w-full h-full object-cover"
      />
    </div>

    {/* Social icons — circular, staggered slide up */}
    <ul className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex gap-2 list-none p-0 m-0">
      {socials.map((s, i) => (
        <li key={i}>
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer"
            className={`flex items-center justify-center w-11 h-11 rounded-full bg-white text-gray-800 hover:bg-black hover:text-white transition-all duration-300 translate-y-44 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 ${s.delay}`}
          >
            {s.icon}
          </a>
        </li>
      ))}
    </ul>

    {/* Name panel — slides up from below */}
    <div
      className="absolute left-0 w-full h-[100px] bg-white z-30 flex flex-col items-center justify-center
                 translate-y-full opacity-0
                 group-hover:translate-y-0 group-hover:opacity-100
                 transition-all duration-500 [transition-delay:0.5s]"
      style={{ bottom: 0 }}
    >
      <h2 className="text-base font-bold text-gray-900 text-center leading-snug m-0">
        Shiv Prakash
      </h2>
      <span className="text-sm font-normal text-gray-500 mt-1">Software Developer</span>
    </div>
  </div>
);

export default function ProfileCards() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-14  px-6 py-16">
      {/* <CardOne /> */}
      <CardTwo />
    </div>
  );
}
