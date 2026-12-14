import type { CSSProperties } from "react";

export default function Nav() {
  return (
    <>
<nav><div className="w"><b>Ember &amp; Leaf</b><div><a href="#methods">Methods</a><a href="#types">Fasting types</a><a href="#body">Your body</a><a href="#eat">Nutrition</a><a href="#track">Tracker</a><a href="#faq">FAQ</a><a className="keep" href="#join" style={{color:"var(--gold)"} as CSSProperties}>Join</a><button id="sb" aria-label="Search (Ctrl+K)">⌕</button><button id="th" aria-label="Toggle theme">◐</button></div></div></nav>
    </>
  );
}
