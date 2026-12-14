import type { CSSProperties } from "react";
import Image from "next/image";

export default function Banner() {
  return (
    <>
<section className="ban" id="break"><div className="bimg" id="bimg"><Image id="par" src="/images/dried-fruits-tea.jpg" alt="Dried fruits, pineapple rings and herbal tea on a tray"  width={740} height={493} /></div><div className="w"><div className="glass"><h2>Break your fast <em>gently</em>.</h2><p style={{color:"#d7e3da"} as CSSProperties}>After a long fast, start small. Water, a few dates or dried fruit, and warm herbal tea ease digestion before your main meal.</p><div className="chips"><span>Dates &amp; dried figs</span><span>Pineapple rings</span><span>Herbal tea</span><span>Unsweetened, when possible</span></div></div></div></section>
    </>
  );
}
