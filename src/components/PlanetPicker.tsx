"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { home } from "@/content/home";
import countries from "@/data/countries.json";

// Planeta z Vandru: canvas 2D a vlastní ortografická projekce, bez knihoven.
// Data (public/data/globe110.json) se stahují až po vykreslení stránky.

const t = home.planet;
const RAD = Math.PI / 180;
// Předoznačené země v úvodu.
const HERO = ["CZ", "SK", "AT", "IT", "HR", "GR", "AL", "GE", "PT", "ES", "FR", "DE", "NO", "MA"];
const byCode = new Map(countries.map((c) => [c.code, c]));
const LEVELS: [number, string][] = [
  [20000, "Světoběžník"],
  [10000, "Objevitel"],
  [5000, "Dobrodruh"],
  [2000, "Průzkumník"],
  [500, "Vandrák"],
  [100, "Tulák"],
  [0, "Turista"],
];
const LAND = ["#2f6b51", "#367357", "#3f7c60", "#4c8a6c"];

type Ring = { ll: number[]; v: Float32Array };
type Land = { code: string | null; rings: Ring[] };

let data: Promise<Land[]> | null = null;

function decode(raw: [string | null, number[][][]][]): Land[] {
  return raw.map(([code, polys]) => ({
    code,
    rings: polys.flat().map((r) => {
      const n = r.length / 2;
      const ll: number[] = [];
      const v = new Float32Array(n * 3);
      let x = 0;
      let y = 0;
      let prev = 0;
      let shift = 0;
      for (let i = 0; i < n; i++) {
        x += r[i * 2];
        y += r[i * 2 + 1];
        const lng = x / 10;
        const lat = y / 10;
        const c = Math.cos(lat * RAD);
        v.set([c * Math.cos(lng * RAD), c * Math.sin(lng * RAD), Math.sin(lat * RAD)], i * 3);
        // Pro zásah ťuknutím musí být délky spojité i přes 180. poledník.
        if (i && Math.abs(lng - prev) > 180 && Math.abs(lat) < 89) shift += lng > prev ? -360 : 360;
        prev = lng;
        ll.push(lng + shift, lat);
      }
      return { ll, v };
    }),
  }));
}

function loadLand() {
  data ??= fetch("/data/globe110.json")
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json();
    })
    .then(decode)
    .catch((e) => {
      data = null;
      throw e;
    });
  return data;
}

function hit(land: Land[], lng: number, lat: number): Land | null {
  for (const f of land) {
    let inside = false;
    for (const { ll } of f.rings) {
      for (const off of [0, 360, -360]) {
        const x = lng + off;
        for (let i = 0, j = ll.length - 2; i < ll.length; j = i, i += 2) {
          const yi = ll[i + 1];
          const yj = ll[j + 1];
          if (yi > lat !== yj > lat && x < ((ll[j] - ll[i]) * (lat - yi)) / (yj - yi) + ll[i]) inside = !inside;
        }
      }
    }
    if (inside) return f;
  }
  return null;
}

/** Střed největšího kusu země (kam planetu natočit). */
function centre(f: Land): [number, number] {
  const ring = f.rings.reduce((a, b) => (b.v.length > a.v.length ? b : a));
  let x = 0;
  let y = 0;
  let z = 0;
  for (let i = 0; i < ring.v.length; i += 3) {
    x += ring.v[i];
    y += ring.v[i + 1];
    z += ring.v[i + 2];
  }
  return [Math.atan2(y, x) / RAD, Math.atan2(z, Math.hypot(x, y)) / RAD];
}

type View = { lng: number; lat: number };

function basis({ lng, lat }: View) {
  const sl = Math.sin(lng * RAD);
  const cl = Math.cos(lng * RAD);
  const sp = Math.sin(lat * RAD);
  const cp = Math.cos(lat * RAD);
  return { e: [-sl, cl, 0], n: [-sp * cl, -sp * sl, cp], f: [cp * cl, cp * sl, sp] };
}

const wrapAngle = (a: number) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));

// Ořez na viditelnou polokouli: co je za horizontem, jde po okraji planety.
function trace(ctx: CanvasRenderingContext2D, v: Float32Array, b: ReturnType<typeof basis>, c: number, R: number) {
  const n = v.length / 3;
  const p: number[] = [];
  let visible = false;
  for (let i = 0; i < n; i++) {
    const x = v[i * 3];
    const y = v[i * 3 + 1];
    const z = v[i * 3 + 2];
    const d = x * b.f[0] + y * b.f[1] + z * b.f[2];
    if (d > 0) visible = true;
    p.push(x * b.e[0] + y * b.e[1], x * b.n[0] + y * b.n[1] + z * b.n[2], d);
  }
  if (!visible) return;
  let started = false;
  let angle: number | null = null;
  const line = (x: number, y: number) => {
    if (started) ctx.lineTo(c + x * R, c - y * R);
    else ctx.moveTo(c + x * R, c - y * R);
    started = true;
  };
  const limb = (x: number, y: number) => {
    const a = Math.atan2(-y, x);
    if (angle === null) line(Math.cos(a), -Math.sin(a));
    else ctx.arc(c, c, R, angle, angle + wrapAngle(a - angle), wrapAngle(a - angle) < 0);
    angle = a;
  };
  for (let i = 0; i < n; i++) {
    const k = i * 3;
    const m = ((i + n - 1) % n) * 3;
    if (i && p[k + 2] > 0 !== p[m + 2] > 0) {
      const s = p[m + 2] / (p[m + 2] - p[k + 2]);
      limb(p[m] + (p[k] - p[m]) * s, p[m + 1] + (p[k + 1] - p[m + 1]) * s);
    }
    if (p[k + 2] > 0) {
      line(p[k], p[k + 1]);
      angle = null;
    } else {
      limb(p[k], p[k + 1]);
    }
  }
  ctx.closePath();
}

// Poledníky a rovnoběžky po 30 stupních, jen přední strana.
function graticule(ctx: CanvasRenderingContext2D, b: ReturnType<typeof basis>, c: number, R: number) {
  const seg = (pts: [number, number][]) => {
    let pen = false;
    for (const [lng, lat] of pts) {
      const cp = Math.cos(lat * RAD);
      const v = [cp * Math.cos(lng * RAD), cp * Math.sin(lng * RAD), Math.sin(lat * RAD)];
      const dot = (a: number[]) => a[0] * v[0] + a[1] * v[1] + a[2] * v[2];
      if (dot(b.f) <= 0) {
        pen = false;
        continue;
      }
      const x = c + dot(b.e) * R;
      const y = c - dot(b.n) * R;
      if (pen) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
      pen = true;
    }
  };
  ctx.beginPath();
  for (let lng = -180; lng < 180; lng += 30) seg(Array.from({ length: 33 }, (_, i) => [lng, -80 + i * 5]));
  for (let lat = -60; lat <= 60; lat += 30) seg(Array.from({ length: 73 }, (_, i) => [-180 + i * 5, lat]));
  ctx.stroke();
}

type Api = { redraw: () => void; face: (code: string) => void };

function Globe({ selected, onToggle, start }: { selected: Set<string>; onToggle: (code: string) => void; start: View }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tip = useRef<HTMLSpanElement>(null);
  const api = useRef<Api | null>(null);
  const live = useRef({ selected, onToggle });
  const [ready, setReady] = useState(false);
  const { lng: lng0, lat: lat0 } = start;

  useEffect(() => {
    live.current = { selected, onToggle };
    api.current?.redraw();
  }, [selected, onToggle]);

  // Naposledy přidaná země z hledání: planeta se k ní otočí.
  useEffect(() => {
    const face = (e: Event) => api.current?.face((e as CustomEvent<string>).detail);
    const el = box.current?.closest(".planet-picker");
    el?.addEventListener("vandr-face", face);
    return () => el?.removeEventListener("vandr-face", face);
  }, []);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const view = { lng: lng0, lat: lat0 };
    let land: Land[] = [];
    let size = 0;
    let dpr = 1;
    let frame = 0;
    let wake: ReturnType<typeof setTimeout> | undefined;
    let last = 0;
    let seen = false;
    let dead = false;
    let dirty = true;
    let hover: string | null = null;
    let target: View | null = null;
    // Chvíli po načtení drží výchozí pohled na Evropu.
    let idleUntil = performance.now() + 12000;
    let vx = 0;
    let vy = 0;
    let press: { id: number; x: number; y: number; sx: number; sy: number; at: number; moved: boolean } | null = null;

    function draw() {
      if (size < 8 || !land.length) return;
      const c = size / 2;
      const R = c - 2;
      const b = basis(view);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.fillStyle = "#163a2b";
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(242,244,238,0.09)";
      graticule(ctx, b, c, R);
      ctx.lineJoin = "round";
      land.forEach((f, i) => {
        ctx.beginPath();
        for (const r of f.rings) trace(ctx, r.v, b, c, R);
        const on = !!f.code && live.current.selected.has(f.code);
        ctx.fillStyle = on ? "#e3a33b" : f.code && f.code === hover ? "#6ba487" : LAND[(i * 7) % LAND.length];
        ctx.fill("evenodd");
        ctx.lineWidth = 0.7;
        ctx.strokeStyle = on ? "#163a2b" : "rgba(242,244,238,0.22)";
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(242,244,238,0.28)";
      ctx.stroke();
    }

    function tick(now: number) {
      frame = 0;
      const dt = Math.min(now - (last || now), 50) / 1000;
      const spin = !still.matches && !press && !target && !hover && now > idleUntil;
      const coast = !press && Math.abs(vx) + Math.abs(vy) > 1;
      // Samovolné otáčení stačí na 30 snímků za vteřinu.
      if (!dirty && spin && !coast && dt < 0.03) {
        frame = requestAnimationFrame(tick);
        return;
      }
      last = now;
      if (target) {
        const dl = ((target.lng - view.lng + 540) % 360) - 180;
        const dp = target.lat - view.lat;
        const k = still.matches ? 1 : Math.min(1, dt * 6);
        view.lng += dl * k;
        view.lat += dp * k;
        if (Math.abs(dl) + Math.abs(dp) < 0.5) target = null;
      } else if (coast) {
        view.lng += vx * dt;
        view.lat = Math.max(-70, Math.min(70, view.lat + vy * dt));
        vx *= Math.pow(0.05, dt);
        vy *= Math.pow(0.05, dt);
      } else if (spin) {
        view.lng += 3 * dt;
      }
      draw();
      dirty = false;
      if (dead || !seen) {
        last = 0;
        return;
      }
      if (target || coast || spin) {
        frame = requestAnimationFrame(tick);
        return;
      }
      // Planeta stojí: nekreslit pořád dokola stejný obrázek, jen se probudit, až se má zase otáčet.
      last = 0;
      clearTimeout(wake);
      if (!still.matches && !press && !hover) wake = setTimeout(redraw, Math.max(0, idleUntil - performance.now()) + 20);
    }

    function redraw() {
      dirty = true;
      if (!frame && !dead) frame = requestAnimationFrame(tick);
    }

    function locate(x: number, y: number) {
      const rect = el.getBoundingClientRect();
      const c = size / 2;
      const px = (x - rect.left - c) / (c - 2);
      const py = -(y - rect.top - c) / (c - 2);
      const q = 1 - px * px - py * py;
      if (q < 0) return null;
      const b = basis(view);
      const z = Math.sqrt(q);
      const v = [0, 1, 2].map((i) => px * b.e[i] + py * b.n[i] + z * b.f[i]);
      const f = hit(land, Math.atan2(v[1], v[0]) / RAD, Math.asin(Math.max(-1, Math.min(1, v[2]))) / RAD);
      return f?.code && byCode.has(f.code) ? f.code : null;
    }

    function label(code: string | null, x = 0, y = 0) {
      const s = tip.current!;
      s.hidden = !code;
      if (!code) return;
      const rect = el.getBoundingClientRect();
      s.textContent = byCode.get(code)!.name;
      s.style.left = `${x - rect.left}px`;
      s.style.top = `${y - rect.top}px`;
    }

    const down = (e: PointerEvent) => {
      if (e.button) return;
      press = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, at: e.timeStamp, moved: false };
      vx = vy = 0;
      target = null;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!press) {
        if (e.pointerType !== "mouse") return;
        const code = locate(e.clientX, e.clientY);
        label(code, e.clientX, e.clientY);
        el.style.cursor = code ? "pointer" : "grab";
        if (code !== hover) {
          hover = code;
          redraw();
        }
        return;
      }
      if (e.pointerId !== press.id) return;
      const k = 1 / (RAD * (size / 2));
      const dx = -(e.clientX - press.x) * k;
      const dy = (e.clientY - press.y) * k;
      const dt = Math.max(e.timeStamp - press.at, 8) / 1000;
      if (Math.hypot(e.clientX - press.sx, e.clientY - press.sy) > 8) press.moved = true;
      if (press.moved) {
        label(null);
        view.lng += dx;
        view.lat = Math.max(-70, Math.min(70, view.lat + dy));
        vx = dx / dt;
        vy = dy / dt;
        redraw();
      }
      press.x = e.clientX;
      press.y = e.clientY;
      press.at = e.timeStamp;
    };
    const up = (e: PointerEvent) => {
      if (!press || e.pointerId !== press.id) return;
      if (!press.moved) {
        const code = locate(e.clientX, e.clientY);
        if (code) live.current.onToggle(code);
        label(code, e.clientX, e.clientY);
        if (e.pointerType !== "mouse") setTimeout(() => label(null), 1600);
      }
      if (still.matches || e.timeStamp - press.at > 80) vx = vy = 0;
      press = null;
      idleUntil = performance.now() + 4000;
      redraw();
    };
    // Svislý posun stránky prstem (touch-action: pan-y) gesto zruší.
    const cancel = () => {
      press = null;
      vx = vy = 0;
      redraw();
    };
    const leave = () => {
      label(null);
      if (hover) {
        hover = null;
        redraw();
      }
    };

    const resize = new ResizeObserver(([entry]) => {
      size = entry.contentRect.width;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = el.height = Math.round(size * dpr);
      draw();
      redraw();
    });
    const sight = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen) redraw();
    });

    api.current = {
      redraw,
      face: (code) => {
        const f = land.find((x) => x.code === code);
        if (!f) return;
        const [lng, lat] = centre(f);
        target = { lng, lat: Math.max(-60, Math.min(60, lat)) };
        idleUntil = performance.now() + 6000;
        redraw();
      },
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", cancel);
    el.addEventListener("pointerleave", leave);

    loadLand()
      .then((l) => {
        if (dead) return;
        land = l;
        resize.observe(box.current!);
        sight.observe(el);
        setReady(true);
      })
      .catch(() => {
        // bez dat zůstane statický kruh
      });

    return () => {
      dead = true;
      clearTimeout(wake);
      cancelAnimationFrame(frame);
      resize.disconnect();
      sight.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", cancel);
      el.removeEventListener("pointerleave", leave);
    };
  }, [lng0, lat0]);

  return (
    <div ref={box} className={`pp-globe${ready ? " pp-ready" : ""}`}>
      <canvas ref={canvas} role="img" aria-label={home.hero.globeAlt} />
      <span ref={tip} className="pp-tip" hidden aria-hidden="true" />
    </div>
  );
}

/* ---- Uložené země (localStorage, když jde; jinak jen v paměti) ---- */

const KEY = "vandr-mapa";
const CHANGE = "vandr-mapa-change";
let memory = "[]";

function subscribe(cb: () => void) {
  window.addEventListener(CHANGE, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CHANGE, cb);
    window.removeEventListener("storage", cb);
  };
}

function read() {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

function write(codes: string[]) {
  memory = JSON.stringify(codes);
  try {
    localStorage.setItem(KEY, memory);
  } catch {
    // zůstane jen v paměti
  }
  window.dispatchEvent(new Event(CHANGE));
}

function parse(raw: string): string[] {
  try {
    const a: unknown = JSON.parse(raw);
    return Array.isArray(a) ? a.filter((c): c is string => typeof c === "string" && byCode.has(c)) : [];
  } catch {
    return [];
  }
}

const plain = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const plural = (n: number) => (n >= 1 && n <= 4 ? "země" : "zemí");
const fmt = (n: number) => new Intl.NumberFormat("cs-CZ").format(n);

function HeroPicker() {
  const [codes, setCodes] = useState(HERO);
  const selected = useMemo(() => new Set(codes), [codes]);
  const onToggle = useCallback(
    (code: string) => setCodes((c) => (c.includes(code) ? c.filter((x) => x !== code) : [...c, code])),
    [],
  );
  return (
    <div className="planet-picker pp-hero">
      <Globe selected={selected} onToggle={onToggle} start={{ lng: 14, lat: 42 }} />
    </div>
  );
}

function toggleStored(code: string) {
  const codes = parse(read());
  write(codes.includes(code) ? codes.filter((x) => x !== code) : [...codes, code]);
}

function FullPicker() {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  const codes = useMemo(() => parse(raw), [raw]);
  const selected = useMemo(() => new Set(codes), [codes]);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const path = usePathname();

  const found = useMemo(() => {
    const q = plain(query.trim());
    if (!q) return [];
    const starts = countries.filter((c) => plain(c.name).startsWith(q));
    const inside = countries.filter((c) => !starts.includes(c) && plain(c.name).includes(q));
    return [...starts, ...inside].slice(0, 7);
  }, [query]);

  const count = codes.length;
  const points = count * 100;
  const percent = Math.round((codes.filter((c) => byCode.get(c)!.un).length / 195) * 100);
  const level = LEVELS.find(([min]) => points >= min)![1];
  const shown = open && found.length > 0;

  function pick(code: string) {
    const adding = !selected.has(code);
    toggleStored(code);
    if (adding) root.current?.dispatchEvent(new CustomEvent("vandr-face", { detail: code }));
    setQuery("");
    setOpen(false);
  }

  function keys(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setOpen(false);
      setQuery("");
      return;
    }
    if (!shown) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : found.length - 1)) % found.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      pick(found[active].code);
    }
  }

  return (
    <div className="planet-picker pp-full" ref={root}>
      <Globe selected={selected} onToggle={toggleStored} start={{ lng: 15, lat: 45 }} />
      <div className="pp-panel">
        <div className="pp-score" aria-live="polite" aria-atomic="true">
          <p className="pp-count">
            <b>{count}</b> <span>{plural(count)}</span>
          </p>
          <p className="pp-percent">
            {percent}{"\u00a0"}% {t.ofWorld}
          </p>
          <p className="pp-tier">
            {t.tierLine} {fmt(points)}{"\u00a0"}bodů a úroveň <strong>{level}</strong>.
          </p>
        </div>

        <div className="pp-search">
          <label htmlFor={`${id}-q`} className="sr-only">
            {t.search}
          </label>
          <input
            id={`${id}-q`}
            type="text"
            role="combobox"
            aria-expanded={shown}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={shown ? `${id}-${found[active]?.code}` : undefined}
            autoComplete="off"
            placeholder={t.search}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
              setOpen(true);
            }}
            onBlur={() => setOpen(false)}
            onKeyDown={keys}
          />
          <ul id={`${id}-list`} role="listbox" aria-label={t.search} hidden={!shown}>
            {found.map((c, i) => (
              <li
                key={c.code}
                id={`${id}-${c.code}`}
                role="option"
                aria-selected={i === active}
                // mousedown, ne click: jinak by pole dřív ztratilo fokus a seznam zmizel
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(c.code)}
              >
                {c.name}
                {selected.has(c.code) ? <small>už máš, ťuknutím odebereš</small> : null}
              </li>
            ))}
          </ul>
        </div>

        {count ? (
          <>
            <ul className="pp-chips">
              {codes.map((c) => (
                <li key={c}>
                  <button type="button" onClick={() => toggleStored(c)} aria-label={`Odebrat: ${byCode.get(c)!.name}`}>
                    {byCode.get(c)!.name} <span aria-hidden="true">×</span>
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className="pp-reset" onClick={() => write([])}>
              Začít znovu
            </button>
          </>
        ) : (
          <p className="pp-empty">{t.empty}</p>
        )}

        <p className="pp-auto">{t.auto}</p>
        {path !== t.link.href && (
          <Link href={t.link.href} className="more-link" prefetch={false}>
            {t.link.label}
          </Link>
        )}
      </div>
    </div>
  );
}

export function PlanetPicker({ size }: { size: "hero" | "full" }) {
  return size === "hero" ? <HeroPicker /> : <FullPicker />;
}
