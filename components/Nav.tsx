import Link from "next/link";

type NavProps = {
  showTools?: boolean;
};

export default function Nav({ showTools = false }: NavProps) {
  return (
    <nav className={showTools ? undefined : "wellness-nav"} aria-label="Main navigation">
      <div className="w">
        <Link className="brand-mark" href="/" aria-label="Restamina home">
          <span className="brand-symbol" aria-hidden="true">r.</span>
          <b>restamina</b>
        </Link>
        <div className="nav-links">
          <Link href="/#methods">Fasting</Link>
          <Link href="/wellness">Wellness library</Link>
          <Link href="/diet-plans">Nutrition</Link>
          <Link href="/fitness">Movement</Link>
          {showTools ? (
            <>
              <button id="sb" aria-label="Search (Ctrl+K)">⌕</button>
              <button id="th" aria-label="Toggle theme">◐</button>
            </>
          ) : null}
          <Link className="keep nav-join" href="/wellness">
            Explore guides <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
