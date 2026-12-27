import { notFound } from "next/navigation";
import { Badge, Progress } from "@/components/Card";
import Card from "@/components/Card";
import Donate from "@/components/Donate";
import { cases, levels, ageGroup } from "@/lib/cases";
export const generateStaticParams=()=>cases.map(c=>({code:c.code}));
export default async function Page({params}:{params:Promise<{code:string}>}){const {code}=await params;const c=cases.find(x=>x.code===code);if(!c)notFound();
return <main className="mx-auto max-w-3xl px-4 py-8"><div className="grid h-64 place-items-center rounded-2xl bg-teal-50 text-8xl">{c.icon}</div>
<p className="mt-4">{c.code}, {ageGroup(c.age)}, đăng ngày {c.date.split("-").reverse().join("/")}</p><h1 className="mb-2 text-3xl font-extrabold">{c.title}</h1><Badge c={c}/><Progress c={c}/>
<h2 className="font-bold">Hoàn cảnh và nhu cầu</h2><p>{c.desc}</p><h2 className="mt-3 font-bold">Lý do xếp cấp {c.level}</h2><p>Minh họa: {levels[c.level-1].toLowerCase()}.</p>
<Donate code={c.code} title={c.title}/><h2 className="mb-3 mt-8 text-xl font-bold">Hoàn cảnh liên quan</h2><div className="grid gap-4 sm:grid-cols-2">{cases.filter(x=>x!==c).sort((a,b)=>Math.abs(a.level-c.level)-Math.abs(b.level-c.level)).slice(0,2).map(x=><Card key={x.code} c={x}/>)}</div></main>}
