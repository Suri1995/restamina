"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const STAGES = ["Fed state: digesting", "Post-absorptive: blood sugar settling", "Fat-burning shift", "Deeper fasting"];
const pad = (n: number) => String(n).padStart(2, "0");
const fmt = (ms: number) => `${pad(Math.floor(ms / 36e5))}:${pad(Math.floor(ms / 6e4) % 60)}:${pad(Math.floor(ms / 1e3) % 60)}`;

export default function Tracker() {
  const [tm, setTm] = useState(16);
  const [st, setSt] = useState("08:00");
  const [wk, setWk] = useState(70);
  const [now, setNow] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem("fs") || "null");
      if (s) { setTm(s.m); setSt(s.t); }
      else { const d = new Date(Date.now() - 6 * 36e5); setSt(`${pad(d.getHours())}:${pad(d.getMinutes())}`); }
    } catch {}
    setReady(true);
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem("fs", JSON.stringify({ m: tm, t: st })); } catch {}
  }, [ready, tm, st]);

  const F = tm * 36e5;
  let e = 0;
  if (now !== null) {
    const [h, m] = st.split(":").map(Number);
    const s = new Date(now); s.setHours(h, m, 0, 0);
    let t = s.getTime(); if (t > now) t -= 864e5;
    e = (now - t) % 864e5;
  }
  const fa = e < F, hr = e / 36e5;
  const pct = (fa ? e / F : (e - F) / (864e5 - F)) * 100;
  const L = Math.max(1.5, wk * 0.033);

  return (
    <section id="track">
      <div className="w split">
        <div className="tilt" data-tilt>
          <Image className="pic" src="/images/clock-water-fruit.jpg" alt="Alarm clock beside a glass of water and a plate of fruit" width={740} height={493} />
          <span className="chip c1">{fa ? "Fasting " : "Eating "}{fmt(e)}</span>
          <span className="chip c2">Water first, always</span>
        </div>
        <div>
          <div className="eb">05 · Live tracker</div>
          <h2>Your live fasting <em>tracker</em></h2>
          <p style={{ color: "var(--mute)" }}>Set when your fast began and watch your day unfold in real time, with a hydration target to match. Your choices are saved on this device.</p>
          <div className="hud">
            <div className="row">
              <label>Method
                <select value={tm} onChange={(ev) => setTm(+ev.target.value)}>
                  <option value={16}>16:8</option><option value={18}>18:6</option><option value={20}>20:4</option>
                </select>
              </label>
              <label>Fast began at
                <input type="time" value={st} onChange={(ev) => setSt(ev.target.value)} />
              </label>
            </div>
            <div className="lvb"><i />LIVE</div>
            <div id="el">{fmt(fa ? F - e : 864e5 - e)}</div>
            <div style={{ color: "#a9bdb0", fontSize: ".9rem" }}>{fa ? "until your eating window opens" : "until your next fast begins"}</div>
            <div className="bar"><div id="bar" style={{ width: `${pct}%` }} /></div>
            <div style={{ fontWeight: 700 }}>{fa ? STAGES[hr < 4 ? 0 : hr < 12 ? 1 : hr < 18 ? 2 : 3] : "Eating window open"}</div>
            <div className="wat">
              <div className="gl"><div id="wf" style={{ height: `${Math.min(100, (L / 4.5) * 100)}%` }} /></div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: ".9rem", color: "#a9bdb0" }}>Body weight: <b style={{ color: "#eaf0e6" }}>{wk}</b> kg</p>
                <input type="range" min={40} max={120} value={wk} onChange={(ev) => setWk(+ev.target.value)} aria-label="Body weight in kilograms" />
                <p style={{ marginTop: 8 }}>
                  <b style={{ font: "400 1.5rem Fraunces, serif", color: "#7fd0f0" }}>{L.toFixed(1)} L</b>{" "}
                  <span style={{ color: "#a9bdb0", fontSize: ".9rem" }}>about {Math.round(L * 4)} glasses a day</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
