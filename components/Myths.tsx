"use client";
import { useState } from "react";

const MYTHS = [
  ["Skipping breakfast ruins your day.", "Many people do well with a later first meal. Overall food quality and consistency matter more than the clock."],
  ["You can eat anything in your window.", "Fasting is not a free pass. Build each meal around vegetables, protein and whole grains."],
  ["Fasting means no water.", "Water, plain tea and black coffee are generally fine, and staying hydrated helps you feel better."],
  ["Longer fasts are always better.", "The best rhythm is one you can sustain. Extended fasts should only be done with medical guidance."],
];

export default function Myths() {
  const [on, setOn] = useState<number | null>(null);
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="w">
        <div className="eb">Myth or fact</div>
        <h2>Fasting myths, <em>busted</em></h2>
        <p style={{ color: "var(--mute)" }}>Hover or tap a card to flip it.</p>
        <div className="mg">
          {MYTHS.map(([m, f], i) => (
            <div key={m} className={`fc${on === i ? " on" : ""}`} tabIndex={0} onClick={() => setOn(on === i ? null : i)}
              onKeyDown={(e) => e.key === "Enter" && setOn(on === i ? null : i)}>
              <div className="fi">
                <div className="ff"><small>MYTH</small><h3>{m}</h3><span className="hn">Tap to flip</span></div>
                <div className="fk"><small>FACT</small><p>{f}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
