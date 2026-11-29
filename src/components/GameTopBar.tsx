import React, { useEffect, useState } from "react";
import { ArrowLeft, Trophy } from "lucide-react";

// The top bar every BGameWorld game shares: back to BGameWorld and the game's
// own tools on the left, the game's mark in the middle, streak and
// leaderboard on the right. Each button is an icon with a small label.
// Same file in every game repo (source: bgameworld-site/tools/games/GameTopBar.tsx).

export type TopBarItem = {
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
  href?: string;
  /** small text shown instead of the label, e.g. "3" for a streak or "4/12" */
  value?: string | number;
  active?: boolean;
  hideOnPhone?: boolean;
  iconOnlyOnPhone?: boolean;
};

const HOME = "https://bgameworld.com/";
// shorter labels where phones are tight
const SHORT: Record<string, string> = { Leaderboard: "Ranks", "How to play": "Help" };

function Btn({ item }: { item: TopBarItem }) {
  const cls =
    "group flex min-w-[40px] sm:min-w-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1 text-[#2c3340] transition-colors hover:bg-black/[.05] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2c3340] " +
    (item.hideOnPhone ? "hidden sm:flex" : "flex");
  const inner = (
    <>
      <span className={`flex h-6 items-center justify-center [&_svg]:h-[22px] [&_svg]:w-[22px] ${item.active ? "text-[#e8590c]" : ""}`} aria-hidden="true">
        {item.icon}
      </span>
      <span className={`whitespace-nowrap text-[10.5px] sm:text-[11px] font-medium leading-none text-[#4a5262] ${item.iconOnlyOnPhone ? "sr-only sm:not-sr-only" : ""}`}>
        {item.value !== undefined && item.value !== "" ? item.value : SHORT[item.label] ? (
          <><span className="sm:hidden">{SHORT[item.label]}</span><span className="hidden sm:inline">{item.label}</span></>
        ) : item.label}
      </span>
    </>
  );
  const aria = item.value !== undefined && item.value !== "" ? `${item.label}: ${item.value}` : item.label;
  return item.href ? (
    <a href={item.href} className={cls} aria-label={aria} title={item.label}>{inner}</a>
  ) : (
    <button type="button" onClick={item.onClick} className={cls} aria-label={aria} title={item.label}>{inner}</button>
  );
}

/** Scrolls to the game's leaderboard (id="leaderboard"), or says how to get one. */
export function useLeaderboardJump() {
  const [note, setNote] = useState("");
  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(""), 2600);
    return () => clearTimeout(t);
  }, [note]);
  const jump = () => {
    const el = document.getElementById("leaderboard");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else setNote("Finish today's puzzle to see the leaderboard");
  };
  return { jump, note };
}

export const GameTopBar: React.FC<{
  title: string;
  logo: React.ReactNode;
  left?: TopBarItem[];
  right?: TopBarItem[];
  note?: string;
  className?: string;
}> = ({ title, logo, left = [], right = [], note, className = "" }) => (
  <header className={`sticky top-0 z-30 ${className || "w-full"} border-b border-[#e6e1d8] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85`}>
    <div className="mx-auto grid h-[60px] w-full max-w-3xl grid-cols-[1fr_auto_1fr] items-center gap-0.5 px-1 sm:h-[72px] sm:gap-1 sm:px-4">
      <nav className="flex items-center gap-0.5 sm:gap-1" aria-label="Game">
        <Btn item={{ label: "All games", icon: <ArrowLeft />, href: HOME, iconOnlyOnPhone: true }} />
        {left.map((it) => <Btn key={it.label} item={it} />)}
      </nav>
      <a href={HOME} className="flex items-center justify-center px-2" aria-label={`${title}, part of BGameWorld`}>
        <h1 className="sr-only">{title}</h1>
        <span className="flex origin-center scale-[.8] items-center sm:scale-100">{logo}</span>
      </a>
      <nav className="flex items-center justify-end gap-0.5 sm:gap-1" aria-label="Scores">
        {right.map((it) => <Btn key={it.label} item={it} />)}
      </nav>
    </div>
    {note && (
      <p role="status" className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#2c3340] px-4 py-2 text-xs font-semibold text-white shadow-lg">
        {note}
      </p>
    )}
  </header>
);

export { Trophy as LeaderboardIcon };
