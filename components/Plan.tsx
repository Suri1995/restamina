import type { CSSProperties } from "react";

export default function Plan() {
  return (
    <>
<section style={{paddingTop:"0"} as CSSProperties}><div className="w"><h2>Your first four <em>weeks</em></h2><p style={{color:"var(--mute)",maxWidth:"38em"} as CSSProperties}>Ease in. Gradual steps are easier to sustain than a sudden jump.</p><div className="wk4">
<div className="wc"><i>1</i><small>Week one</small><h3>12:12 · Settle in</h3><p>Finish dinner earlier and skip late-night snacks. Start the morning with water.</p></div>
<div className="wc"><i>2</i><small>Week two</small><h3>14:10 · Stretch</h3><p>Push your first meal back an hour or two, and make it rich in protein and fibre.</p></div>
<div className="wc"><i>3</i><small>Week three</small><h3>16:8 · Find your flow</h3><p>Settle on an 8-hour window that fits your day. Keep meals whole-food and balanced.</p></div>
<div className="wc"><i>4</i><small>Week four</small><h3>Review &amp; adjust</h3><p>Check your energy, sleep and hunger. Keep, shorten or pause the fast as your body needs.</p></div>
</div></div></section>
    </>
  );
}
