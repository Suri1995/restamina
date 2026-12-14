import type { CSSProperties } from "react";

export default function SampleDay() {
  return (
    <>
<section className="hzs"><div className="w">
<h2>A sample 16:8 <em>day</em></h2>
<p style={{color:"var(--mute)",maxWidth:"36em"} as CSSProperties}>Eating window 11:00 to 19:00. Portions depend on your needs.</p>
<div className="day">
<div className="m" data-tilt><svg viewBox="0 0 200 150"><rect width="200" height="150" fill="#e8efe0"/><circle cx="100" cy="82" r="52" fill="#fff" stroke="#c8d4bd" strokeWidth="3"/><circle cx="100" cy="82" r="34" fill="#f6d68c"/><circle cx="86" cy="76" r="7" fill="#d9776a"/><circle cx="108" cy="90" r="7" fill="#7aa86b"/><circle cx="112" cy="70" r="6" fill="#b3d4a6"/></svg><div><small>11:00 · Break the fast</small><h3 style={{fontSize:"1.15rem",margin:".2em 0 0"} as CSSProperties}>Egg &amp; avocado bowl</h3><p>Eggs, avocado, greens, berries and a slice of sourdough.</p></div></div>
<div className="m" data-tilt><svg viewBox="0 0 200 150"><rect width="200" height="150" fill="#f3ead2"/><path d="M40 70h120a60 60 0 0 1-120 0z" fill="#fff" stroke="#c8d4bd" strokeWidth="3"/><path d="M52 70h96" stroke="#7aa86b" strokeWidth="12" strokeLinecap="round"/><circle cx="80" cy="64" r="8" fill="#d9776a"/><circle cx="120" cy="62" r="9" fill="#e9b24c"/></svg><div><small>14:00 · Midday meal</small><h3 style={{fontSize:"1.15rem",margin:".2em 0 0"} as CSSProperties}>Chickpea quinoa salad</h3><p>Quinoa, chickpeas, cucumber, tomato, olive oil and lemon.</p></div></div>
<div className="m" data-tilt><svg viewBox="0 0 200 150"><rect width="200" height="150" fill="#e8efe0"/><path d="M60 60h80l-10 56a8 8 0 0 1-8 7H78a8 8 0 0 1-8-7z" fill="#fff" stroke="#c8d4bd" strokeWidth="3"/><path d="M68 72h64" stroke="#e9b24c" strokeWidth="10" strokeLinecap="round"/><circle cx="90" cy="58" r="7" fill="#d9776a"/><circle cx="112" cy="56" r="6" fill="#7aa86b"/></svg><div><small>16:30 · Snack</small><h3 style={{fontSize:"1.15rem",margin:".2em 0 0"} as CSSProperties}>Yogurt, nuts &amp; fruit</h3><p>Plain yogurt, walnuts, chia and seasonal fruit.</p></div></div>
<div className="m" data-tilt><svg viewBox="0 0 200 150"><rect width="200" height="150" fill="#dfe8d6"/><circle cx="100" cy="82" r="54" fill="#fff" stroke="#c8d4bd" strokeWidth="3"/><ellipse cx="92" cy="86" rx="30" ry="16" fill="#efa59a"/><path d="M104 66q22 4 28 24" stroke="#4f8a5e" strokeWidth="10" fill="none" strokeLinecap="round"/><circle cx="126" cy="96" r="8" fill="#e9b24c"/></svg><div><small>18:30 · Last meal</small><h3 style={{fontSize:"1.15rem",margin:".2em 0 0"} as CSSProperties}>Baked fish &amp; vegetables</h3><p>Salmon or tofu with roasted vegetables and sweet potato.</p></div></div>
</div><div className="hzp"><i id="hzi"></i></div></div></section>
    </>
  );
}
