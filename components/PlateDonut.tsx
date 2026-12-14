import type { CSSProperties } from "react";

export default function PlateDonut() {
  return (
    <>
<section><div className="w"><div className="eb">Nutrition</div><h2>Build a <em>50-25-25</em> plate</h2><p style={{color:"var(--mute)",maxWidth:"40em"} as CSSProperties}>A simple, widely used way to fill your eating window. Add healthy oils like olive oil in moderation, and drink water, tea or coffee.</p>
<div className="split" style={{marginTop:"44px"} as CSSProperties}><div className="dn" id="dn"><svg viewBox="0 0 200 200" style={{maxWidth:"380px",width:"100%",margin:"auto",display:"block"} as CSSProperties} role="img" aria-label="Donut chart: 50% vegetables and fruit, 25% whole grains, 25% protein"><g transform="rotate(-90 100 100)"><circle className="s" cx="100" cy="100" r="70" pathLength="100" stroke="#7aa86b" style={{"--d":"49"} as CSSProperties} strokeDashoffset="0"/><circle className="s" cx="100" cy="100" r="70" pathLength="100" stroke="#e9b24c" style={{"--d":"24"} as CSSProperties} strokeDashoffset="-50"/><circle className="s" cx="100" cy="100" r="70" pathLength="100" stroke="#d9776a" style={{"--d":"24"} as CSSProperties} strokeDashoffset="-75"/></g><text x="100" y="98" textAnchor="middle" className="dt">Your</text><text x="100" y="122" textAnchor="middle" className="dt">plate</text></svg></div>
<div><div className="di"><b className="pc" data-n="50" style={{color:"#4f8a5e"} as CSSProperties}>0</b><div><h3>Vegetables &amp; fruit</h3><p>Go for variety and colour. They bring fibre, vitamins and volume that keeps you full.</p></div></div><div className="di"><b className="pc" data-n="25" style={{color:"#b98524"} as CSSProperties}>0</b><div><h3>Whole grains</h3><p>Oats, millet, brown rice and quinoa for steady energy.</p></div></div><div className="di"><b className="pc" data-n="25" style={{color:"#c4604f"} as CSSProperties}>0</b><div><h3>Healthy protein</h3><p>Fish, eggs, beans, lentils, tofu and nuts to support muscle and fullness.</p></div></div></div></div></div></section>
    </>
  );
}
