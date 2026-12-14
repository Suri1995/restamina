"use client";
import { useEffect, useState } from "react";

export default function StreakCard() {
  const [d, setD] = useState<boolean[]>(Array(14).fill(false));
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem("hs") || "[]");
      setD(Array.from({ length: 14 }, (_, i) => !!s[i]));
    } catch {}
  }, []);
  const toggle = (i: number) => {
    const n = [...d]; n[i] = !n[i]; setD(n);
    try { localStorage.setItem("hs", JSON.stringify(n.map(Number))); } catch {}
  };
  let m = 0, c = 0;
  d.forEach((v) => { c = v ? c + 1 : 0; m = Math.max(m, c); });
  return (
    <div className="bt b6">
      <small>Consistency</small>
      <h3>Your longest streak: <span id="stk">{m}</span> days</h3>
      <p>Tap each day you stuck to your plan. Your taps are saved on this device.</p>
      <div className="hm">
        {d.map((v, i) => <button key={i} aria-label={`Day ${i + 1}`} className={v ? "on" : ""} onClick={() => toggle(i)} />)}
      </div>
    </div>
  );
}
