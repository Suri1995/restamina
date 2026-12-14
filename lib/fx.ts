/** Select a fasting method (Methods section listens) and scroll to it. */
export const selectMethod = (i: number) => {
  window.dispatchEvent(new CustomEvent("select-method", { detail: i }));
  document.getElementById("methods")?.scrollIntoView({ behavior: "smooth" });
};

/** Small confetti burst at viewport coordinates. */
export function burst(x: number, y: number) {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const cols = ["#e9b24c", "#7aa86b", "#fff3c8", "#d9776a"];
  for (let i = 0; i < 40; i++) {
    const d = document.createElement("i");
    const a = Math.random() * 6.28, v = 80 + Math.random() * 180;
    d.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:8px;height:12px;border-radius:2px;z-index:95;pointer-events:none;background:${cols[i % 4]}`;
    document.body.appendChild(d);
    d.animate(
      [
        { transform: "translate(0,0) rotate(0)", opacity: 1 },
        { transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v + 160}px) rotate(${Math.random() * 720}deg)`, opacity: 0 },
      ],
      { duration: 1200 + Math.random() * 600, easing: "cubic-bezier(.2,.7,.3,1)" }
    ).onfinish = () => d.remove();
  }
}
