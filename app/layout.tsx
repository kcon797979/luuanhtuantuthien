import "./globals.css";
import Link from "next/link";
export const metadata={title:"Kết Nối Yêu Thương"};
const nav=[["/","Trang chủ"],["/#hoan-canh","Hoàn cảnh"],["/#cach-ung-ho","Cách ủng hộ"],["/#minh-bach","Minh bạch"],["/#lien-he","Liên hệ"]];
const Links=()=><>{nav.map(([h,t])=><Link key={h} href={h} className="py-2">{t}</Link>)}<Link href="/#hoan-canh" className="btn">Ủng hộ ngay</Link></>;
export default function Layout({children}:{children:React.ReactNode}){return <html lang="vi"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;800&display=swap"/></head><body>
<header className="flex flex-wrap items-center justify-between gap-3 bg-white p-4"><Link href="/" className="text-xl font-extrabold text-[#087F8C]">❤️ Kết Nối Yêu Thương</Link>
<nav className="hidden items-center gap-5 lg:flex"><Links/></nav><details className="lg:hidden"><summary className="btn alt">Menu</summary><nav className="flex flex-col gap-1 pt-2"><Links/></nav></details></header>
{children}<footer id="lien-he" className="mt-12 bg-[#172B4D] p-8 text-white">Liên hệ: chưa cấu hình. Toàn bộ tên, câu chuyện và số tiền trên trang là dữ liệu minh họa.</footer></body></html>}
