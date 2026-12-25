"use client";

import { useState } from "react";

// Převodník koruny na místní měnu a zpět podle kurzu z dat (ne živý kurz).

const num = (s: string) => Number(s.replace(/\s/g, "").replace(",", "."));
const out = (n: number) => String(Math.round(n * 100) / 100).replace(".", ",");

export function Converter({ code, rate, date }: { code: string; rate: number; date: string }) {
  const [czk, setCzk] = useState("100");
  const [local, setLocal] = useState(out(100 / rate));
  const convert = (value: string, k: number) => {
    const n = num(value);
    return value.trim() && Number.isFinite(n) ? out(n * k) : "";
  };
  return (
    <div className="converter">
      <label>
        <span>Kč</span>
        <input
          inputMode="decimal"
          autoComplete="off"
          value={czk}
          onChange={(e) => {
            setCzk(e.target.value);
            setLocal(convert(e.target.value, 1 / rate));
          }}
        />
      </label>
      <label>
        <span>{code}</span>
        <input
          inputMode="decimal"
          autoComplete="off"
          value={local}
          onChange={(e) => {
            setLocal(e.target.value);
            setCzk(convert(e.target.value, rate));
          }}
        />
      </label>
      <p>Orientační kurz k {date}.</p>
    </div>
  );
}
