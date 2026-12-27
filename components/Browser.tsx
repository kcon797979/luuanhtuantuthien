"use client";
import { useState } from "react";
import Card from "./Card";
import { cases, ages, levels } from "@/lib/cases";
const plain=(s:string)=>s.normalize("NFD").replace(/\p{M}/gu,"").replace(/đ/gi,"d").toLowerCase();
export default function Browser(){
const [q,setQ]=useState(""),[a,setA]=useState(""),[l,setL]=useState(""),[s,setS]=useState("urgent");
const list=cases.filter(c=>plain(c.code+" "+c.title+" "+c.desc).includes(plain(q.trim()))&&(!a||(c.age>=ages[+a][1]&&c.age<=ages[+a][2]))&&(!l||c.level===+l))
.sort((x,y)=>s==="new"?y.date.localeCompare(x.date):s==="near"?Number(x.got>=x.goal)-Number(y.got>=y.goal)||y.got/y.goal-x.got/x.goal:s==="need"?(y.goal-y.got)-(x.goal-x.got):y.level-x.level||y.date.localeCompare(x.date));
return <><div className="mb-4 grid gap-2 md:grid-cols-5">
<input className="field" aria-label="Tìm kiếm" placeholder="Tìm tên, mã, từ khóa..." value={q} onChange={e=>setQ(e.target.value)}/>
<select className="field" aria-label="Độ tuổi" value={a} onChange={e=>setA(e.target.value)}><option value="">Tất cả độ tuổi</option>{ages.map((g,i)=><option key={i} value={i}>{g[0]}</option>)}</select>
<select className="field" aria-label="Mức khẩn cấp" value={l} onChange={e=>setL(e.target.value)}><option value="">Tất cả mức độ</option>{levels.map((t,i)=><option key={i} value={i+1}>Cấp {i+1}: {t}</option>)}</select>
<select className="field" aria-label="Sắp xếp" value={s} onChange={e=>setS(e.target.value)}><option value="urgent">Khẩn cấp nhất</option><option value="new">Mới nhất</option><option value="near">Gần đạt mục tiêu</option><option value="need">Còn thiếu nhiều nhất</option></select>
<button className="btn alt" onClick={()=>{setQ("");setA("");setL("");setS("urgent")}}>Xóa bộ lọc</button></div>
<p className="mb-3" role="status">{list.length?`${list.length} hoàn cảnh`:"Không tìm thấy. Hãy đổi từ khóa hoặc xóa bộ lọc."}</p>
<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map(c=><Card key={c.code} c={c}/>)}</div></>}
