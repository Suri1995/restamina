import type { CSSProperties } from "react";

export default function Nutrition() {
  return (
    <>
<section id="eat"><div className="w split">
<svg className="plate" viewBox="0 0 400 400" role="img" aria-label="Illustration of a balanced plate">
<circle cx="200" cy="200" r="190" fill="#dfe8d6"/><circle cx="200" cy="200" r="160" fill="#fff" stroke="#c8d4bd" strokeWidth="3"/>
<path d="M200 200 L200 52 A148 148 0 0 1 340 152 Z" fill="#7aa86b"/>
<path d="M200 200 L340 152 A148 148 0 0 1 270 335 Z" fill="#e9b24c"/>
<path d="M200 200 L270 335 A148 148 0 0 1 100 320 Z" fill="#d9776a"/>
<path d="M200 200 L100 320 A148 148 0 0 1 200 52 Z" fill="#4f8a5e"/>
<circle cx="200" cy="200" r="34" fill="#fff"/><circle cx="130" cy="150" r="22" fill="#a3c995" opacity=".7"/><circle cx="260" cy="110" r="16" fill="#a3c995" opacity=".7"/>
<ellipse cx="300" cy="245" rx="22" ry="12" fill="#f6d68c"/><ellipse cx="190" cy="300" rx="24" ry="14" fill="#efa59a"/>
<ellipse cx="150" cy="250" rx="30" ry="18" fill="#6aa479" opacity=".8"/>
</svg>
<div>
<div className="eb">04 · Nutrition</div><h2>Fasting works best with food that <em>earns its place</em>.</h2>
<p style={{color:"var(--mute)"} as CSSProperties}>Fill your eating window with whole, minimally processed food. Build each plate around vegetables and protein, add smart carbs and healthy fats, and drink plenty of water, tea or black coffee while fasting.</p>
<div className="foods">
<div className="f"><svg viewBox="0 0 52 52"><circle cx="26" cy="28" r="20" fill="#7aa86b"/><path d="M26 8c6-6 14-4 16 0-6 0-12 2-16 0z" fill="#3f7a4e"/><circle cx="18" cy="26" r="4" fill="#a3c995"/></svg><div><b>Leafy and colorful vegetables</b><p>Fibre, potassium and volume for fullness.</p></div></div>
<div className="f"><svg viewBox="0 0 52 52"><ellipse cx="26" cy="30" rx="22" ry="14" fill="#d9776a"/><ellipse cx="22" cy="27" rx="10" ry="5" fill="#efa59a"/></svg><div><b>Lean protein</b><p>Fish, eggs, legumes, tofu, yogurt for muscle and satiety.</p></div></div>
<div className="f"><svg viewBox="0 0 52 52"><path d="M26 4c8 8 10 20 0 44-10-24-8-36 0-44z" fill="#e9b24c"/><path d="M26 10v34" stroke="#b98524" strokeWidth="2"/></svg><div><b>Whole grains</b><p>Oats, millet, brown rice and quinoa for steady energy.</p></div></div>
<div className="f"><svg viewBox="0 0 52 52"><path d="M26 4c12 10 18 22 12 34-4 8-20 8-24 0C8 26 14 14 26 4z" fill="#4f8a5e"/><circle cx="26" cy="32" r="8" fill="#e6d79a"/></svg><div><b>Healthy fats</b><p>Avocado, nuts, seeds and olive oil.</p></div></div>
</div></div></div></section>
    </>
  );
}
