import Browser from "@/components/Browser";
import { cases, vnd } from "@/lib/cases";
export default function Home(){const done=cases.filter(c=>c.got>=c.goal).length;return <main>
<section className="bg-[#087F8C] px-4 py-16 text-center text-white"><p className="text-5xl" aria-hidden>🤝</p><h1 className="text-4xl font-extrabold md:text-6xl">Chung tay lan tỏa yêu thương</h1><p className="my-4 text-lg">Mỗi sự đóng góp đều có thể giúp một hoàn cảnh vượt qua khó khăn.</p><a href="#hoan-canh" className="btn alt">Khám phá hoàn cảnh</a></section>
<div className="mx-auto max-w-7xl px-4"><dl className="my-8 grid gap-3 text-center sm:grid-cols-3">{[["Đang cần hỗ trợ",cases.length-done],["Đã nhận (minh họa)",vnd(cases.reduce((s,c)=>s+c.got,0))],["Đạt mục tiêu",done]].map(([k,v])=><div key={k}><dd className="text-3xl font-extrabold text-[#087F8C]">{v}</dd><dt>{k}</dt></div>)}</dl>
<section id="hoan-canh"><h2 className="mb-4 text-2xl font-bold">Hoàn cảnh cần chung tay</h2><Browser/></section>
<section id="cach-ung-ho" className="mt-10"><h2 className="text-2xl font-bold">Cách ủng hộ</h2><p>Chọn hoàn cảnh, chọn số tiền, chuyển khoản đúng nội dung, rồi chờ quản trị viên đối soát.</p></section>
<section id="minh-bach" className="mt-10"><h2 className="text-2xl font-bold">Minh bạch</h2><p>Chưa có giao dịch thật hay báo cáo chi tiêu. Số liệu hiện tại chỉ để minh họa giao diện.</p></section></div></main>}
