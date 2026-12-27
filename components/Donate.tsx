"use client";
import { useState } from "react";
import { vnd } from "@/lib/cases";
export default function Donate({code,title}:{code:string,title:string}){
const [n,setN]=useState(100000),[ref,setRef]=useState("");
return <section id="ung-ho" className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
<h2 className="text-xl font-bold">Ủng hộ {code}: {title}</h2><p className="my-2 rounded bg-yellow-100 p-3">Chế độ minh họa: vui lòng không chuyển tiền.</p>
<div className="flex flex-wrap gap-2">{[50000,100000,200000,500000,1000000].map(v=><button key={v} className={n===v?"btn":"btn alt"} aria-pressed={n===v} onClick={()=>{setN(v);setRef("")}}>{vnd(v)}</button>)}</div>
<label className="mt-3 block">Số tiền khác (đ)<input className="field block w-full" type="number" min={1000} value={n||""} onChange={e=>{setN(Math.floor(+e.target.value));setRef("")}}/></label>
<input className="field mt-2 w-full" placeholder="Tên hiển thị (để trống nếu ẩn danh)" aria-label="Tên hiển thị"/>
<textarea className="field mt-2 w-full" placeholder="Lời nhắn" aria-label="Lời nhắn"/>
<button className="btn mt-2" disabled={n<1000} onClick={()=>setRef(Date.now().toString(36).toUpperCase())}>Xem thông tin chuyển khoản thử</button>
{ref&&<p className="mt-3" role="status">Ngân hàng và số tài khoản: <b>chưa cấu hình</b><br/>Số tiền: {vnd(n)}<br/>Nội dung: <b>UNGHO {code} {ref}</b><br/>Chưa có giao dịch nào được ghi nhận.</p>}
</section>}
