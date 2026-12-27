const raw: [string,number,number,number,number,string][] = [
["Bé cần hỗ trợ chi phí điều trị",4,5,60,39,"🧒"],["Cụ bà sống một mình cần hỗ trợ sinh hoạt",74,4,24,9.6,"👵"],
["Học sinh thiếu sách và đồ dùng học tập",10,3,8,2,"📚"],["Người lao động gặp khó khăn sau tai nạn",42,4,45,13,"🦺"],
["Sinh viên cần hỗ trợ học phí",20,2,15,12,"🎓"],["Thiếu niên cần xe đạp đến trường",14,1,3,3,"🚲"],
["Người mẹ trẻ cần vốn mưu sinh",29,2,20,5,"🧺"],["Cụ ông cần sửa mái nhà dột",68,3,35,28,"🏚️"],
["Bé cần sữa và đồ dùng thiết yếu",2,3,10,4,"🍼"],["Trụ cột gia đình cần chi phí phẫu thuật",51,5,90,31,"🏥"],
["Học sinh cần máy tính để học",16,1,9,1.5,"💻"],["Thanh niên cần xe lăn mới",25,2,12,7,"♿"]];
export const levels = ["Hỗ trợ thông thường","Cần hỗ trợ trong thời gian tới","Cần hỗ trợ sớm","Rất cần hỗ trợ","Khẩn cấp"];
export const colors = ["bg-green-700 text-white","bg-blue-700 text-white","bg-yellow-300 text-black","bg-orange-400 text-black","bg-red-700 text-white"];
export const ages: [string,number,number][] = [["0–5 tuổi",0,5],["6–12 tuổi",6,12],["13–17 tuổi",13,17],["18–35 tuổi",18,35],["36–59 tuổi",36,59],["Từ 60 tuổi",60,200]];
export const cases = raw.map(([title,age,level,goal,got,icon],i)=>({
 code:`HT-${String(i+1).padStart(4,"0")}`, title, age, level, icon, goal:goal*1e6, got:got*1e6, date:`2026-12-${String(i+1).padStart(2,"0")}`,
 desc:`Câu chuyện minh họa: ${title.toLowerCase()}, mong được cộng đồng chung tay.`}));
export type Case = (typeof cases)[number];
export const vnd = (n:number)=>n.toLocaleString("vi-VN")+"đ";
export const ageGroup = (a:number)=>ages.find(([,l,h])=>a>=l&&a<=h)![0];
