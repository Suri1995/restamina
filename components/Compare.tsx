"use client";
import type { CSSProperties } from "react";
import { P } from "@/lib/data";
import { selectMethod } from "@/lib/fx";

const COLORS: Record<string, string> = { B: "#7aa86b", I: "#e9b24c", A: "#d9776a" };

export default function Compare() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="w">
        <div className="eb">Compare</div>
        <h2>Methods at a <em>glance</em></h2>
        <p style={{ color: "var(--mute)", maxWidth: "40em" }}>
          Approximate share of time spent fasting or calorie-restricted. Longer is not better, so choose the rhythm you can sustain. Tap a row to see it on the dial.
        </p>
        <div style={{ marginTop: 32 }}>
          {P.map((p, i) => {
            const v = Math.round((p.f / p.u) * 100);
            return (
              <div key={p.n} className="cr" tabIndex={0} role="button" onClick={() => selectMethod(i)}
                onKeyDown={(e) => e.key === "Enter" && selectMethod(i)}
                style={{ "--w": `${v}%`, "--c": COLORS[p.lv[0]] } as CSSProperties}>
                <div className="cn"><b>{p.n}</b><span>{p.nm}</span></div>
                <div className="ct"><div className="cf" /></div>
                <div className="cv2"><b className="pc" data-n={v}>0</b><small>{p.lv}</small></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
