"use client";
import { useState } from "react";
import type { CSSProperties } from "react";

const ST = ["Fed state: you digest and absorb nutrients, and insulin is higher.", "Post-absorptive: insulin eases and the body draws on stored glycogen.", "Fat-burning shift: glycogen runs lower and fat plays a bigger fuel role.", "Deeper fasting: routine cell-recycling processes ramp up; human research is still emerging."];

export default function EnergyChart() {
  const [h, setH] = useState(0);
  const x = 40 + h * 30.83;
  return (
    <>
<section className="band" style={{paddingTop:"0"} as CSSProperties}><div className="w"><div className="eb">Inside your body</div><h2>Your energy across a <em>24-hour fast</em></h2><p className="mute" style={{maxWidth:"40em"} as CSSProperties}>An illustrative view of how insulin and fat use are commonly described to shift. Drag the slider to explore. Individual responses vary.</p>
<div className="cv" id="cv"><svg viewBox="0 0 820 300" role="img" aria-label="Illustrative chart of insulin and fat use across 24 hours"><g fontSize="12" fill="#aebfb4" textAnchor="middle"><rect x="40" y="20" width="123" height="230" fill="#fff" opacity=".04"/><rect x="163" y="20" width="247" height="230" fill="#fff" opacity=".08"/><rect x="410" y="20" width="185" height="230" fill="#fff" opacity=".04"/><rect x="595" y="20" width="185" height="230" fill="#fff" opacity=".08"/>
<text x="101" y="40">Fed</text><text x="286" y="40">Post-absorptive</text><text x="502" y="40">Fat-burning shift</text><text x="687" y="40">Deeper fasting</text>
<text x="40" y="272">0h</text><text x="163" y="272">4h</text><text x="410" y="272">12h</text><text x="595" y="272">18h</text><text x="780" y="272">24h</text><text x="410" y="294">hours since your last meal</text></g>
<path className="ln" pathLength="1" stroke="#7fd0f0" d="M40 90 C90 30 130 40 190 110 S330 215 430 225 S640 232 780 232"/><path className="ln" pathLength="1" stroke="#e9b24c" d="M40 235 C200 235 300 230 400 190 S600 80 780 55"/>
<text x="56" y="70" fill="#7fd0f0" fontSize="13">Insulin</text><text x="690" y="92" fill="#e9b24c" fontSize="13">Fat use</text><line id="cl" x1={x} x2={x} y1="20" y2="250" stroke="#fff" strokeDasharray="4 4" opacity=".7"/></svg>
<input type="range" id="hs" min="0" max="24" value={h} onChange={(e) => setH(+e.target.value)} aria-label="Hours since last meal" /><p id="hr"><b style={{ color: "var(--gold)" }}>Hour {h}</b> · {ST[h < 4 ? 0 : h < 12 ? 1 : h < 18 ? 2 : 3]}</p></div></div></section>
    </>
  );
}
