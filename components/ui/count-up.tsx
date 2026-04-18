"use client";

import { useEffect, useMemo, useState } from "react";
import { animate } from "framer-motion";
import { cn } from "@/lib/utils";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const fn = () => setReduced(mq.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return reduced;
}

type ParsedValue =
  | { kind: "int"; end: number }
  | { kind: "percent"; end: number; decimals: number }
  | { kind: "currency"; end: number }
  | { kind: "literal"; text: string };

function parseKpiValue(text: string): ParsedValue {
  const t = text.trim();
  if (/^\d+$/.test(t)) return { kind: "int", end: parseInt(t, 10) };
  const pct = t.match(/^([\d.]+)%$/);
  if (pct) {
    const raw = pct[1];
    const end = parseFloat(raw);
    const decimals = raw.includes(".") ? Math.min(raw.split(".")[1]!.length, 2) : 0;
    return { kind: "percent", end, decimals };
  }
  const cur = t.match(/^\$\s*([\d,]+)$/);
  if (cur) return { kind: "currency", end: parseInt(cur[1]!.replace(/,/g, ""), 10) };
  return { kind: "literal", text: t };
}

function formatValue(parsed: ParsedValue, n: number): string {
  if (parsed.kind === "literal") return parsed.text;
  if (parsed.kind === "int") return Math.round(n).toLocaleString("en-US", { maximumFractionDigits: 0 });
  if (parsed.kind === "currency")
    return `$${Math.round(n).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
  return `${n.toFixed(parsed.decimals)}%`;
}

type ParsedDelta = { sign: "+" | "-"; end: number; decimals: number } | null;

function parseDelta(text: string): ParsedDelta {
  const m = text.trim().match(/^([+-])([\d.]+)%$/);
  if (!m || (m[1] !== "+" && m[1] !== "-")) return null;
  const raw = m[2]!;
  const end = parseFloat(raw);
  const decimals = raw.includes(".") ? Math.min(raw.split(".")[1]!.length, 2) : 0;
  return { sign: m[1] as "+" | "-", end, decimals };
}

export function CountUpDisplay({ text, className }: { text: string; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const parsed = useMemo(() => parseKpiValue(text), [text]);
  const end = parsed.kind === "literal" ? 0 : parsed.end;
  const [live, setLive] = useState(0);

  useEffect(() => {
    if (parsed.kind === "literal") return;

    if (reduced) {
      setLive(end);
      return;
    }

    setLive(0);
    const ctrl = animate(0, end, {
      duration: 1.35,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setLive(v),
    });
    return () => ctrl.stop();
  }, [parsed, end, reduced, text]);

  if (parsed.kind === "literal") {
    return <span className={cn("tabular-nums", className)}>{parsed.text}</span>;
  }

  return <span className={cn("tabular-nums", className)}>{formatValue(parsed, live)}</span>;
}

export function CountUpDelta({ text, className }: { text: string; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const parsed = useMemo(() => parseDelta(text), [text]);
  const [live, setLive] = useState(0);

  useEffect(() => {
    if (!parsed) return;
    if (reduced) {
      setLive(parsed.end);
      return;
    }
    setLive(0);
    const ctrl = animate(0, parsed.end, {
      duration: 1.05,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.12,
      onUpdate: (v) => setLive(v),
    });
    return () => ctrl.stop();
  }, [parsed, reduced, text]);

  if (!parsed) {
    return <span className={cn("tabular-nums", className)}>{text}</span>;
  }

  const num = parsed.decimals > 0 ? live.toFixed(parsed.decimals) : Math.round(live).toString();
  return (
    <span className={cn("tabular-nums", className)}>
      {parsed.sign}
      {num}%
    </span>
  );
}
