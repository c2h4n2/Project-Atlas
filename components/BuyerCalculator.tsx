"use client";

import { useState } from "react";
import { monitorMetrics, printerBreakEven, printerCost, storagePlan } from "@/lib/buyer-calculations";

function Field({ label, value, change, min = 0, max = 1000000, step = 1 }: {
  label: string; value: string; change: (v: string) => void; min?: number; max?: number; step?: number;
}) {
  return <label className="block text-sm font-semibold text-slate-200">{label}
    <input type="number" inputMode="decimal" min={min} max={max} step={step} value={value}
      onChange={(event) => change(event.target.value)}
      className="mt-2 w-full rounded-xl border border-white/20 bg-slate-950 px-3 py-2.5 text-white focus:border-cyan-400 focus:outline-none" />
  </label>;
}

const num = (s: string) => s.trim() === "" ? NaN : Number(s);
const currency = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
const format = (n: number, digits = 1) => n.toLocaleString("en-US", { maximumFractionDigits: digits });
function Result({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl border border-cyan-400/20 bg-slate-950/70 p-4"><p className="text-sm text-slate-400">{label}</p><p className="mt-2 text-2xl font-bold text-cyan-300">{value}</p></div>;
}
function Invalid() { return <p role="status" className="mt-4 text-amber-300">Enter valid numbers within the indicated ranges.</p>; }

function Monitor() {
  const [size, setSize] = useState("27");
  const [width, setWidth] = useState("2560");
  const [height, setHeight] = useState("1440");
  const [scale, setScale] = useState("100");
  const result = num(size) >= 10 && num(size) <= 120 && num(width) >= 320 && num(width) <= 16000 && num(height) >= 240 && num(height) <= 16000 && num(scale) >= 50 && num(scale) <= 300
    ? monitorMetrics(num(size), num(width), num(height), num(scale)) : null;
  return <>
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Screen diagonal (inches)" value={size} change={setSize} min={10} max={120} step={0.1} />
      <Field label="Horizontal pixels" value={width} change={setWidth} min={320} max={16000} />
      <Field label="Vertical pixels" value={height} change={setHeight} min={240} max={16000} />
      <Field label="Display scaling (%)" value={scale} change={setScale} min={50} max={300} />
    </div>
    {result ? <div className="mt-5 grid gap-3 sm:grid-cols-2" aria-live="polite">
      <Result label="Pixel density" value={format(result.ppi) + " PPI"} />
      <Result label="Active panel size" value={format(result.widthInches) + ' × ' + format(result.heightInches) + ' in'} />
      <Result label="Approx. logical workspace" value={result.logicalWidth + " × " + result.logicalHeight} />
    </div> : <Invalid />}
    <p className="mt-4 text-sm text-slate-400">Density = diagonal pixel count ÷ diagonal inches. Panel geometry assumes a flat rectangular active screen and square pixels; it excludes bezels and the stand.</p>
  </>;
}

type PrinterFields = { price: string; supplies: string; yield: string };
function Printer() {
  const [volume, setVolume] = useState("100");
  const [months, setMonths] = useState("36");
  const [a, setA] = useState<PrinterFields>({price: "100", supplies: "30", yield: "300"});
  const [b, setB] = useState<PrinterFields>({price: "300", supplies: "40", yield: "2000"});
  const compute = (p: PrinterFields) => {
    const numbers = [num(volume), num(months), num(p.price), num(p.supplies), num(p.yield)];
    if (numbers.some(n => !Number.isFinite(n) || n > 1000000) || num(months) > 600) return null;
    return printerCost(numbers[0], numbers[1], numbers[2], numbers[3], numbers[4]);
  };
  const rA = compute(a), rB = compute(b);
  const breakEven = rA && rB ? printerBreakEven(num(a.price), num(b.price), rA.perPage, rB.perPage) : null;
  return <>
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Pages printed per month" value={volume} change={setVolume} />
      <Field label="Ownership period (months)" value={months} change={setMonths} min={1} max={600} />
    </div>
    <div className="mt-5 grid gap-5 sm:grid-cols-2">
      {([["Printer A", a, setA], ["Printer B", b, setB]] as const).map(([label, p, setP]) =>
        <fieldset key={label} className="space-y-4 rounded-xl border border-white/15 p-4">
          <legend className="px-2 font-bold text-white">{label}</legend>
          <Field label="Purchase price ($)" value={p.price} change={v => setP({...p, price: v})} step={0.01} />
          <Field label="Replacement supply cost ($)" value={p.supplies} change={v => setP({...p, supplies: v})} step={0.01} />
          <Field label="Stated yield (pages)" value={p.yield} change={v => setP({...p, yield: v})} min={1} />
        </fieldset>
      )}
    </div>
    {rA && rB ? <div aria-live="polite" className="mt-5 space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Result label="Printer A estimated total" value={currency(rA.total)} />
        <Result label="Printer B estimated total" value={currency(rB.total)} />
        <Result label="A consumables per page" value={format(rA.perPage * 100, 3) + "¢"} />
        <Result label="B consumables per page" value={format(rB.perPage * 100, 3) + "¢"} />
      </div>
      <p className="text-lg font-semibold text-white">{Math.abs(rA.total - rB.total) < 0.005 ? "Estimated costs are equal." : (rA.total < rB.total ? "Printer A" : "Printer B") + " is estimated to cost " + currency(Math.abs(rA.total - rB.total)) + " less."}</p>
      <p className="text-sm text-slate-300">{breakEven !== null ? "Break-even: approximately " + format(breakEven, 0) + " pages" + (num(volume) > 0 ? " (" + format(breakEven / num(volume)) + " months at this volume)." : ".") : "There is no positive break-even volume under these inputs."}</p>
    </div> : <Invalid />}
    <p className="mt-4 text-sm text-slate-400">Defaults are hypothetical. Estimate assumes a proportional consumable cost; excludes starter supplies, paper, maintenance, taxes and electricity.</p>
  </>;
}

function Storage() {
  const [system, setSystem] = useState("100");
  const [games, setGames] = useState("500");
  const [projects, setProjects] = useState("250");
  const [growth, setGrowth] = useState("200");
  const [reserve, setReserve] = useState("20");
  const numbers = [num(system), num(games), num(projects), num(growth), num(reserve)];
  const result = numbers.some(n => n > 1000000) || num(reserve) > 90 ? null : storagePlan(numbers[0], numbers[1], numbers[2], numbers[3], numbers[4]);
  return <>
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="System and apps (GB)" value={system} change={setSystem} />
      <Field label="Games and media (GB)" value={games} change={setGames} />
      <Field label="Working projects (GB)" value={projects} change={setProjects} />
      <Field label="Expected growth (GB)" value={growth} change={setGrowth} />
      <Field label="Free-space reserve (%)" value={reserve} change={setReserve} max={90} />
    </div>
    {result ? <div aria-live="polite" className="mt-5 grid gap-3 sm:grid-cols-2">
      <Result label="Planned data" value={format(result.used) + " GB"} />
      <Result label="Minimum nominal capacity" value={format(result.required) + " GB"} />
      <Result label="Next common capacity" value={result.recommended === null ? "More than 8 TB" : result.recommended >= 1000 ? format(result.recommended / 1000) + " TB" : result.recommended + " GB"} />
      {result.gib !== null && <Result label="Approx. raw binary capacity" value={format(result.gib, 0) + " GiB"} />}
    </div> : <Invalid />}
    <p className="mt-4 text-sm text-slate-400">Capacity = planned data ÷ (1 − reserve). Actual available space is lower after formatting and system partitions. A backup needs separate storage.</p>
  </>;
}

export default function BuyerCalculator({ tool }: { tool: "monitor" | "printer" | "storage" }) {
  return <section className="rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-5 sm:p-8" aria-label="Buyer calculator">
    <h2 className="mb-5 text-2xl font-bold text-white">{tool === "monitor" ? "Monitor size and pixel-density calculator" : tool === "printer" ? "Printer cost and break-even calculator" : "SSD capacity planner"}</h2>
    {tool === "monitor" ? <Monitor /> : tool === "printer" ? <Printer /> : <Storage />}
  </section>;
}
