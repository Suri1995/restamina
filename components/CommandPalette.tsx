"use client";
import { useEffect, useMemo, useState } from "react";
import { P } from "@/lib/data";
import { selectMethod } from "@/lib/fx";

const SECTIONS: [string, string][] = [["methods", "Methods"], ["types", "Fasting types"], ["body", "Your body"], ["eat", "Nutrition"], ["track", "Tracker"], ["faq", "FAQ"]];
type Item = { t: string; s: string; f: () => void };
const go = (id: string, block: ScrollLogicalPosition = "start") => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block });

/** Ctrl/Cmd+K command palette. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const items = useMemo<Item[]>(() => [
    ...SECTIONS.map(([id, t]) => ({ t, s: "Section", f: () => go(id) })),
    ...P.map((p, i) => ({ t: `${p.n} · ${p.nm}`, s: "Method", f: () => selectMethod(i) })),
    { t: "Take the quiz", s: "Tool", f: () => go("quiz", "center") },
  ], []);
  const list = items.filter((c) => c.t.toLowerCase().includes(q.toLowerCase()));
  const show = () => { setQ(""); setSel(0); setOpen(true); };

  useEffect(() => {
    const onOpen = () => show();
    window.addEventListener("open-palette", onOpen);
    return () => window.removeEventListener("open-palette", onOpen);
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); open ? setOpen(false) : show(); }
      else if (open) {
        if (e.key === "Escape") setOpen(false);
        else if (e.key === "ArrowDown") setSel((s) => Math.min(list.length - 1, s + 1));
        else if (e.key === "ArrowUp") setSel((s) => Math.max(0, s - 1));
        else if (e.key === "Enter" && list[sel]) { list[sel].f(); setOpen(false); }
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, list, sel]);

  if (!open) return null;
  return (
    <div id="cp" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="cpb">
        <input id="cq" autoFocus value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} placeholder="Jump to a section or method…" aria-label="Search" />
        <div id="cl2">
          {list.length ? list.map((c, i) => (
            <button key={c.t} className={`ci${i === sel ? " on" : ""}`} onClick={() => { c.f(); setOpen(false); }}>
              <span>{c.t}</span><small>{c.s}</small>
            </button>
          )) : <p style={{ padding: 16 }}>No results</p>}
        </div>
      </div>
    </div>
  );
}
