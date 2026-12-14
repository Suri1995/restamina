"use client";
import { useEffect, useRef, useState } from "react";

const f2 = (h: number) => {
  h = ((h % 24) + 24) % 24;
  return `${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`;
};
const nameFor = (L: number) =>
  L <= 1.5 ? "OMAD · One Meal A Day" : L <= 4.5 ? "20:4 · The Warrior Diet" : L <= 6.5 ? "18:6 · Extended Time-Restricted Eating"
  : L <= 8.5 ? "16:8 · Time-Restricted Eating" : L <= 10.5 ? "14:10 · A gentle step" : "12:12 · The easiest start";

export default function EatingWindow() {
  const [start, setStart] = useState(11);
  const [len, setLen] = useState(8);
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef(false);

  const move = (e: { clientX: number; clientY: number }) => {
    const r = svg.current!.getBoundingClientRect();
    const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) + Math.PI / 2;
    setStart((Math.round(((((a / (2 * Math.PI)) * 24) % 24) + 24) % 24 * 2) / 2) % 24);
  };
  useEffect(() => {
    const mv = (e: PointerEvent) => drag.current && move(e);
    const up = () => { drag.current = false; };
    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerup", up);
    return () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); };
  }, []);

  const a = (start / 24) * 2 * Math.PI;
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="w">
        <div className="eb">Plan</div>
        <h2>Design your <em>eating window</em></h2>
        <p style={{ color: "var(--mute)", maxWidth: "40em" }}>Drag the gold handle around the clock to choose when you start eating, then set how long your window lasts.</p>
        <div className="dd">
          <div className="ddc">
            <svg ref={svg} viewBox="0 0 280 280" role="img" aria-label="24-hour clock showing your eating window"
              onPointerDown={(e) => { drag.current = true; move(e); }}>
              <circle cx="140" cy="140" r="110" fill="none" stroke="#2c5441" strokeWidth="26" />
              <circle cx="140" cy="140" r="110" fill="none" stroke="#e9b24c" strokeWidth="26" pathLength={24}
                strokeDasharray={`${len} ${24 - len}`} strokeDashoffset={-start} transform="rotate(-90 140 140)" />
              <g fontSize="11" fill="#a9bdb0" textAnchor="middle">
                <text x="140" y="14">00</text><text x="268" y="144">06</text><text x="140" y="274">12</text><text x="12" y="144">18</text>
              </g>
              <text id="dbig" x="140" y="140" textAnchor="middle">{24 - len}:{len}</text>
              <text id="dsub" x="140" y="162" textAnchor="middle">fast : eat</text>
              <circle id="dhd" r="15" cx={140 + 110 * Math.sin(a)} cy={140 - 110 * Math.cos(a)} fill="#fff" stroke="#e9b24c" strokeWidth="5" />
            </svg>
          </div>
          <div className="ddi">
            <label htmlFor="dst">Start eating at <span>{f2(start)}</span></label>
            <input type="range" id="dst" min={0} max={23.5} step={0.5} value={start} onChange={(e) => setStart(+e.target.value)} />
            <label htmlFor="dl">Window length: <span>{len} hours</span></label>
            <input type="range" id="dl" min={2} max={12} step={0.5} value={len} onChange={(e) => setLen(+e.target.value)} />
            <div className="ddt">
              <div><small>Eating window</small><b>{f2(start)} – {f2(start + len)}</b></div>
              <div><small>Fasting</small><b>{24 - len} h</b></div>
            </div>
            <p style={{ margin: 0, color: "var(--mute)" }}>Closest method: <b style={{ color: "var(--ink)" }}>{nameFor(len)}</b></p>
          </div>
        </div>
      </div>
    </section>
  );
}
