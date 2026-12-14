"use client";
import { FormEvent, useState } from "react";
import { burst } from "@/lib/fx";

export default function Newsletter() {
  const [msg, setMsg] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top);
    setMsg("Thank you. You’re on the list.");
    e.currentTarget.reset();
  };
  return (
    <section id="join" style={{ paddingTop: 0 }}>
      <div className="w">
        <div className="cta">
          <h2>Start gently. Eat <em>beautifully.</em></h2>
          <p>Get one weekly email with a simple fasting tip and a seasonal healthy recipe.</p>
          <form onSubmit={submit}>
            <input type="email" required placeholder="you@example.com" aria-label="Email address" />
            <button className="btn" type="submit">Join the newsletter</button>
          </form>
          <div id="ok" role="status">{msg}</div>
        </div>
      </div>
    </section>
  );
}
