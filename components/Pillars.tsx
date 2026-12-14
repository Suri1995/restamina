import type { CSSProperties } from "react";
import StreakCard from "./StreakCard";

export default function Pillars() {
  return (
    <>
<section><div className="w"><div className="eb">Beyond the fast</div><h2>Five pillars of <em>everyday health</em></h2><p style={{color:"var(--mute)",maxWidth:"40em"} as CSSProperties}>Fasting works best alongside the habits around it. These small, steady choices add up.</p>
<div className="bn">
<div className="bt b1"><small>Hydration</small><h3>Sip steadily</h3><p>Many guidelines suggest around 6–8 glasses of fluid a day. Water, plain tea and black coffee all count, and they are fine during a fast.</p><div className="gls"><svg viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 30Q50 0 100 30T200 30T300 30T400 30V100H0Z"/></svg><svg viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 40Q50 10 100 40T200 40T300 40T400 40V100H0Z"/></svg></div></div>
<div className="bt b2"><div className="moon"></div><small>Sleep</small><h3>7–9 hours</h3><p>The range most adults need. Rested bodies find hunger easier to manage.</p></div>
<div className="bt b3"><div className="eqz"><i></i><i></i><i></i><i></i><i></i></div><small>Movement</small><h3>150 min a week</h3><p>The WHO suggests at least this much moderate activity for adults.</p></div>
<div className="bt b4"><div className="brt"><span>Inhale</span><span>Exhale</span></div><small>Mindful eating</small><h3>Slow down</h3><p>Breathe, chew slowly and stop when comfortably full.</p></div>
<div className="bt b5"><svg className="lf" viewBox="0 0 48 48"><path d="M8 40C8 18 22 8 42 8c0 22-10 34-30 34z" fill="#7aa86b"/><path d="M10 38L30 18" stroke="#2f6a4c" strokeWidth="2"/></svg><small>Whole foods</small><h3>Mostly unprocessed</h3><p>Vegetables, legumes, fruit, nuts, whole grains and lean protein.</p></div>
<StreakCard />
</div></div></section>
    </>
  );
}
