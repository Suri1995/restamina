import type { CSSProperties } from "react";

export default function Safety() {
  return (
    <>
<section className="band"><div className="w">
<h2>Know before you <em>start</em></h2>
<div className="two">
<div style={{background:"var(--deep)",borderColor:"#2f4d3e",color:"#eaf0e6"} as CSSProperties}><h3>Often reported benefits</h3><ul style={{color:"#b8c9bd"} as CSSProperties}><li>Easier calorie control for some people</li><li>Possible improvements in blood sugar and insulin sensitivity</li><li>A simpler daily eating structure</li><li>Weight loss comparable to ordinary calorie cutting in many trials</li></ul></div>
<div className="warn"><h3>Talk to a doctor first if you</h3><ul><li>Are pregnant, breastfeeding or under 18</li><li>Have diabetes or take glucose-lowering medicine</li><li>Have a history of eating disorders</li><li>Are underweight or have a chronic condition</li></ul></div>
</div></div></section>
    </>
  );
}
