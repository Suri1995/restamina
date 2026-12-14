"use client";
import { useEffect, useState } from "react";
import { P } from "@/lib/data";

const C = 2 * Math.PI * 94;

export default function Methods() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const h = (e: Event) => setI((e as CustomEvent<number>).detail);
    window.addEventListener("select-method", h);
    return () => window.removeEventListener("select-method", h);
  }, []);
  const p = P[i];
  const eat = ((p.u - p.f) / p.u) * C;

  return (
    <section id="methods" style={{ position: "relative" }}>
      <div className="wvw">
        <svg viewBox="0 0 2880 56" preserveAspectRatio="none">
          <path fill="#183629" d="M0 28Q180 0 360 28T720 28T1080 28T1440 28T1800 28T2160 28T2520 28T2880 28V0H0Z" />
        </svg>
      </div>
      <div className="w">
        <div className="eb">01 · Methods</div>
        <h2>Find your fasting <em>rhythm</em>.</h2>
        <p style={{ color: "var(--mute)", maxWidth: "38em" }}>
          Every method has a name and a pattern. Choose one to see how your day or week is split between fasting and eating.
        </p>
        <div className="mx">
          <div className="mtabs" role="tablist" aria-label="Fasting methods">
            {P.map((m, k) => (
              <button key={m.n} className="mtab" role="tab" aria-selected={k === i} onClick={() => setI(k)}>
                <b>{m.n}</b><span>{m.nm}</span>
              </button>
            ))}
          </div>
          <div className="mp">
            <div>
              <svg viewBox="0 0 240 240" role="img" aria-label="Fasting and eating dial">
                <circle className="orbit" cx="120" cy="120" r="112" />
                <circle cx="120" cy="120" r="94" fill="none" stroke="#2c5441" strokeWidth="22" />
                <circle id="arc" cx="120" cy="120" r="94" fill="none" stroke="#e9b24c" strokeWidth="22" strokeLinecap="round"
                  strokeDasharray={`${eat - 8 > 0 ? eat - 8 : eat} ${C}`}
                  transform={`rotate(${-90 + (p.rev ? 0 : (11 / 24) * 360)} 120 120)`} />
                <text className="big" x="120" y="124" textAnchor="middle">{p.n}</text>
                <text className="sm" x="120" y="150" textAnchor="middle">{p.sub}</text>
              </svg>
              <div className="leg">
                <span><i style={{ background: "#2c5441", border: "1px solid #5f8d74" }} /><em style={{ fontStyle: "normal" }}>{p.fl.replace(" window", "")}</em></span>
                <span><i style={{ background: "#e9b24c" }} /><em style={{ fontStyle: "normal" }}>{p.el.replace(" window", "")}</em></span>
              </div>
            </div>
            <div key={i} className="pp">
              <span className="bd">{p.lv}</span>
              <h3 style={{ fontSize: "2.1rem", margin: ".4em 0 .3em" }}>{p.nm}</h3>
              <p id="dsc">{p.d}</p>
              <div className="tiles">
                <div><small>{p.fl}</small><b>{p.fv}</b></div>
                <div><small>{p.el}</small><b>{p.ev}</b></div>
              </div>
              <p className="bf"><b>Best for:</b> {p.bf}</p>
              <p className="bf"><b>Example:</b> {p.ex}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
