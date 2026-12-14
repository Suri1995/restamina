const RAIL: [string, string][] = [["methods", "Methods"], ["types", "Fasting types"], ["body", "Your body"], ["eat", "Nutrition"], ["track", "Tracker"], ["faq", "FAQ"]];

/** Fixed UI furniture: preloader, cursor ring, progress bar, glow, side rail, mobile dock, back-to-top. */
export default function Chrome() {
  return (
    <>
      <div id="pre"><i /><b id="pn">0</b></div>
      <div id="ring" />
      <div id="pg" />
      <div id="glow" />
      <div id="rail">
        {RAIL.map(([id, l]) => <a key={id} href={`#${id}`} data-l={l} aria-label={l} />)}
      </div>
      <div id="dock">
        <a href="#methods">Methods</a><a href="#body">Body</a><a href="#eat">Eat</a><a href="#track">Tracker</a>
      </div>
      <a id="top" href="#" aria-label="Back to top">↑</a>
    </>
  );
}
