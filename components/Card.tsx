import Link from "next/link";
import { Case, colors, levels, vnd, ageGroup } from "@/lib/cases";
export function Progress({c}:{c:Case}){const p=Math.min(100,Math.round(c.got/c.goal*100));return <div className="my-3 text-sm">
<div className="h-2 rounded bg-slate-200"><div className="h-2 rounded bg-[#087F8C]" style={{width:p+"%"}}/></div>
<p className="mt-1"><b>{vnd(c.got)}</b> / {vnd(c.goal)} ({p}%)</p></div>}
export const Badge=({c}:{c:Case})=><span className={`rounded-full px-3 py-1 text-sm font-semibold ${colors[c.level-1]}`}>Cấp {c.level}: {levels[c.level-1]}</span>;
export default function Card({c}:{c:Case}){const href=`/hoan-canh/${c.code}`;return <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-lg">
<Link href={href} aria-label={c.title} className="grid h-40 place-items-center bg-teal-50 text-6xl">{c.icon}</Link>
<div className="flex flex-1 flex-col items-start p-4"><Badge c={c}/><p className="mt-2 text-sm">{c.code}, {ageGroup(c.age)}</p>
<h3 className="text-lg font-bold"><Link href={href}>{c.title}</Link></h3><p className="line-clamp-3 text-sm text-slate-600">{c.desc}</p>
<div className="mt-auto w-full"><Progress c={c}/><div className="flex gap-2"><Link className="btn alt flex-1 text-center" href={href}>Xem hoàn cảnh</Link><Link className="btn flex-1 text-center" href={href+"#ung-ho"}>Ủng hộ</Link></div></div></div></article>}
