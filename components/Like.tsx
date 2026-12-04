"use client";
import { useState } from "react";

export default function Like({ label }: { label: string }) {
  const [on, setOn] = useState(false);
  return (
    <button className={`like${on ? " on" : ""}`} aria-label={label} aria-pressed={on} onClick={() => setOn(!on)} type="button">
      <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="none" stroke="#141414" strokeWidth="2" /></svg>
    </button>
  );
}
