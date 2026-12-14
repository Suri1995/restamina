"use client";
import { useEffect, useRef, useState } from "react";
import { GL, P, QZ } from "@/lib/data";
import { burst, selectMethod } from "@/lib/fx";

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<number[]>([]);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (step === 4 && a[3] !== 0 && box.current) {
      const b = box.current.getBoundingClientRect();
      burst(b.left + b.width / 2, b.top + 40);
    }
  }, [step, a]);

  const ix = a[0] === 2 ? (a[2] === 0 ? 1 : 4) : a[2] > 0 && a[0] === 1 ? 4 : 0;
  const p = P[ix];
  const reset = () => { setStep(0); setA([]); };
  const answer = (i: number) => { setA((prev) => { const n = [...prev]; n[step] = i; return n; }); setStep(step + 1); };
  const mute = { color: "#c4d3c8" };

  return (
    <section id="quiz">
      <div className="w">
        <div className="eb">Quick quiz</div>
        <h2>Which rhythm <em>suits you?</em></h2>
        <p style={{ color: "var(--mute)", maxWidth: "40em" }}>Four questions to point you toward a gentle starting method. This is general guidance, not medical advice.</p>
        <div className="qz">
          <div>
            <div id="qs">{step < 4 ? `Question ${step + 1} of 4` : "Your result"}</div>
            <div className="qbar"><div id="qb" style={{ width: `${(step / 4) * 100}%` }} /></div>
            <p style={{ color: "#aebfb4", margin: 0 }}>Your answers stay on this page.</p>
          </div>
          <div key={step} ref={box} className="pp">
            {step < 4 ? (
              <>
                <h3 style={{ fontSize: "1.7rem" }}>{QZ[step][0]}</h3>
                {QZ[step][1].map((t, i) => <button key={t} className="qo" onClick={() => answer(i)}>{t}</button>)}
              </>
            ) : a[3] === 0 ? (
              <>
                <h3 style={{ fontSize: "2rem" }}>Talk to a professional first</h3>
                <p style={mute}>Because of what you shared, please speak with a doctor or dietitian before trying fasting. Healthy eating still helps: explore the plate and meal ideas on this page.</p>
                <button className="btn" onClick={reset}>Retake quiz</button>
              </>
            ) : (
              <>
                <small style={{ color: "var(--gold)", letterSpacing: ".14em", fontWeight: 700 }}>YOUR SUGGESTED START</small>
                <h3 style={{ fontSize: "2.4rem", margin: ".3em 0" }}>{p.n} · {p.nm}</h3>
                <p style={mute}>{p.d}</p>
                <p style={mute}>{GL[a[1]]}{a[0] === 0 ? " New to fasting? Begin with 12:12 for a week, then build up gradually." : ""}</p>
                <button className="btn" onClick={() => selectMethod(ix)}>See it on the dial</button>{" "}
                <button className="btn ghost" onClick={reset}>Retake</button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
