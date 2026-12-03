/* ===== DỮ LIỆU ÔN TẬP =====
Cấu trúc:
CHAPTERS = [{ id, title, groups:[{ type, title, items:[{ kw, refs:[["1.24","a"],...], note?, check? }] }] }]
type: "keyword" (nhìn từ khóa) | "wrong" (đề hỏi SAI) | "pair" (cặp dễ nhầm) | "calc" (tính toán)
check: chuỗi ghi chú khi đáp án cần kiểm tra lại (hiện khung vàng).
Thêm chương/nhóm/câu bằng cách chép thêm object theo mẫu. Chương 1 bên dưới là dữ liệu mẫu đối chiếu từ file đề + đáp án. */
const CHAPTERS = [
{ id:1, title:"Chương 1. Giới thiệu chung", groups:[
 { type:"keyword", title:"Nhìn từ khóa → khoanh luôn", items:[
  { kw:"MEMR – đọc từ ngăn nhớ", refs:[["1.24","a"]] },
  { kw:"MEMW – ghi ra ngăn nhớ", refs:[["1.25","b"]], note:"Đề viết 'lệnh/dữ liệu'" },
  { kw:"IOR – đọc dữ liệu từ TBNV", refs:[["1.26","c"]] },
  { kw:"IOW – ghi dữ liệu ra TBNV", refs:[["1.27","d"]] },
  { kw:"INTR – từ ngoài gửi CPU xin ngắt", refs:[["1.28","a"],["1.16","a"]], note:"INTR là ngắt cứng chắn được" },
  { kw:"INTA – CPU trả lời chấp nhận ngắt", refs:[["1.29","b"]] },
  { kw:"HOLD – từ ngoài gửi CPU xin dùng bus", refs:[["1.30","c"],["1.18","d"]] },
  { kw:"HLDA – CPU đồng ý nhường bus", refs:[["1.31","d"],["1.19","a"]] },
  { kw:"Von Neumann – 1 bộ xử lý tuần tự + chương trình nằm sẵn trong bộ nhớ", refs:[["1.13","d"]], note:"Đáp án 'cả a và c'" }
 ]},
 { type:"wrong", title:"Đề hỏi SAI → tìm từ khóa lỗi", items:[
  { kw:"1.15 – chọn b", refs:[["1.15","b"]], note:"Sai vì MEMW là GHI, không phải 'đọc lệnh'." },
  { kw:"1.17 – chọn c", refs:[["1.17","c"]], note:"Sai vì INTA là CPU trả lời, không phải 'từ bên ngoài yêu cầu ngắt'." },
  { kw:"1.32 – chọn c", refs:[["1.32","c"]], note:"Sai vì MEMR là ĐỌC, không phải ghi." },
  { kw:"1.33 – chọn b", refs:[["1.33","b"]], note:"Sai vì MEMW do CPU phát ra, không phải từ ngoài gửi vào." },
  { kw:"1.34 – chọn d", refs:[["1.34","d"]], note:"Sai vì IOR truy nhập cổng vào/ra, không phải truy nhập CPU." },
  { kw:"1.35 – chọn a", refs:[["1.35","a"]], note:"Sai vì IOW do CPU phát ra, không phải từ ngoài xin ngắt." },
  { kw:"1.36 – chọn b", refs:[["1.36","b"]], note:"Sai vì INTR từ ngoài gửi vào CPU, không phải CPU phát." },
  { kw:"1.37 – chọn c", refs:[["1.37","c"]], note:"Sai vì INTA là chấp nhận ngắt, không phải ghi cổng." },
  { kw:"1.38 – chọn b", refs:[["1.38","b"]], note:"Sai vì NMI là ngắt KHÔNG chắn được." },
  { kw:"1.39 – chọn a", refs:[["1.39","a"]], note:"Sai vì HOLD từ ngoài gửi vào CPU, không phải CPU phát." },
  { kw:"1.40 – chọn c", refs:[["1.40","c"]], note:"Sai vì HLDA là CPU trả lời, không phải từ ngoài xin ngắt." }
 ]},
 { type:"pair", title:"Cặp từ khóa đối lập", items:[
  { kw:"INTR ↔ INTA", note:"INTR: từ ngoài → CPU (xin). INTA: CPU → ngoài (chấp nhận).", refs:[["1.28","a"],["1.29","b"]] },
  { kw:"HOLD ↔ HLDA", note:"HOLD: từ ngoài → CPU (xin bus). HLDA: CPU → ngoài (nhường bus).", refs:[["1.30","c"],["1.31","d"]] },
  { kw:"NMI ↔ INTR", note:"NMI: cứng, KHÔNG chắn được. INTR: cứng, chắn được.", refs:[["1.11","c"],["1.16","a"]] }
 ]},
 { type:"keyword", title:"Câu cần kiểm tra lại đáp án", items:[
  { kw:"1.8 – Các hoạt động của máy tính", refs:[["1.8","c"]], check:"File đáp án riêng ghi 1.8 = d, nhưng bảng đáp án in trong file đề ghi 1.8 = c (Thực hiện chương trình, ngắt, vào/ra). Nên hỏi lại giảng viên." }
 ]},
 { type:"calc", title:"Câu tính toán / suy luận", items:[] }
]},
{ id:2, title:"Chương 2. Biểu diễn dữ liệu và số học máy tính", groups:[] },
{ id:3, title:"Chương 3. Bộ xử lý", groups:[] },
{ id:4, title:"Chương 4. Kiến trúc tập lệnh", groups:[] },
{ id:5, title:"Chương 5. Hệ thống nhớ", groups:[] },
{ id:6, title:"Chương 6. Hệ thống vào ra", groups:[] }
];
