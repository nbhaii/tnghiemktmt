// data/chuong4.js — CHƯƠNG 4. KIẾN TRÚC TẬP LỆNH (52 câu)
// Nguồn: De_Thi_KTMT_-_HN.pdf + dap_an_KTMT.pdf
// type: "dung" = đề hỏi chọn ĐÚNG | "sai" = đề hỏi chọn SAI / KHÔNG PHẢI / KHÔNG CÓ
// groups: 1 = nhìn từ khóa | 2 = đề hỏi sai | 3 = cặp đối lập | 4 = tính toán / suy luận
// img: đường dẫn ảnh minh họa (câu 4.29 → 4.36 là câu hình vẽ); imgNote: mô tả hình bằng chữ
// review: true = đáp án cần kiểm tra lại (xem note)

window.KTMT_DATA = window.KTMT_DATA || {};

window.KTMT_DATA[4] = {
  chapter: 4,
  title: "Kiến trúc tập lệnh",
  total: 52,
  groupNames: {
    1: "Nhìn từ khóa → khoanh luôn",
    2: "Đề hỏi SAI / KHÔNG PHẢI → tìm từ khóa lỗi",
    3: "Cặp từ khóa đối lập / gần giống nhau",
    4: "Câu phải tính toán / suy luận"
  },

  // ---- NHÓM 3: cặp đối lập ----
  pairs: [
    {
      title: "7 mode địa chỉ: nhìn toán hạng là biết mode",
      cols: ["Mode", "Toán hạng là", "Nhận dạng (ví dụ lấy từ đề)", "Câu"],
      rows: [
        ["Tức thì", "hằng số nằm ngay trong lệnh; chỉ làm toán hạng NGUỒN", "ADD BX,10 · ADD CX,20 · SUB CX,70", "4.2, 4.3, 4.18, 4.37"],
        ["Trực tiếp", "nội dung ngăn nhớ có địa chỉ ghi ngay trong lệnh", "MOV DX,[20] · SUB BX,[30] · SUB CX,[90] · ADD DX,[40] · MOV BX,[80]", "4.5, 4.6, 4.7, 4.39, 4.40"],
        ["Gián tiếp", "ngăn nhớ có địa chỉ nằm trong NGĂN NHỚ khác", "(đề không có lệnh mẫu, chỉ có sơ đồ 4.30)", "4.8, 4.30"],
        ["Thanh ghi", "nội dung của thanh ghi, không tham chiếu bộ nhớ", "ADD AX,CX", "4.9, 4.10, 4.31"],
        ["Gián tiếp qua thanh ghi", "ngăn nhớ có địa chỉ nằm trong THANH GHI (thanh ghi con trỏ)", "MOV DX,[BP] · SUB AX,[BX] · ADD AX,[BP]", "4.13, 4.22, 4.32, 4.41, 4.42"],
        ["Dịch chuyển", "địa chỉ = nội dung thanh ghi + hằng số; kết hợp gián tiếp qua thanh ghi + TRỰC TIẾP", "MOV AX,[BX]+50 · ADD DX,[SI]+30", "4.14, 4.23, 4.33, 4.43, 4.44"],
        ["Ngăn xếp", "ngầm hiểu, là ngăn nhớ đỉnh ngăn xếp", "PUSH AX · POP BX · POP DX", "4.16, 4.17, 4.45, 4.46"]
      ]
    },
    {
      title: "Gián tiếp ≠ Gián tiếp qua thanh ghi ≠ Thanh ghi (chú ý chữ 'nằm trong')",
      cols: ["Mode", "Câu đúng", "Câu bẫy (đảo ngược)", "Câu"],
      rows: [
        ["Gián tiếp", "ngăn nhớ có địa chỉ nằm trong ngăn nhớ khác", "'ngăn nhớ có địa chỉ nằm trong thanh ghi' (đó là gián tiếp qua thanh ghi)", "4.8-b"],
        ["Gián tiếp qua thanh ghi", "ngăn nhớ có địa chỉ nằm trong thanh ghi", "'thanh ghi có địa chỉ nằm trong ngăn nhớ' (sai)", "4.12-a, 4.22-b, 4.28-d"],
        ["Thanh ghi", "nội dung của thanh ghi; không tham chiếu bộ nhớ", "'nội dung ngăn nhớ có địa chỉ nằm trong thanh ghi' (sai)", "4.9-c, 4.21-a"],
        ["Gián tiếp (nói chung)", "toán hạng là nội dung ngăn nhớ; có thể gián tiếp nhiều lần; tốc độ chậm", "'toán hạng là nội dung của thanh ghi' (sai)", "4.20-b"]
      ]
    },
    {
      title: "Dịch chuyển: kết hợp với TRỰC TIẾP, không phải tức thì",
      cols: ["Phát biểu", "Đúng/Sai", "Câu"],
      rows: [
        ["Dịch chuyển = gián tiếp qua thanh ghi + trực tiếp", "đúng", "4.23-a"],
        ["Dịch chuyển = gián tiếp qua thanh ghi + tức thì", "SAI (đáp án câu 4.14)", "4.14-a"],
        ["Địa chỉ toán hạng = nội dung thanh ghi + hằng số", "đúng", "4.14-c"]
      ]
    },
    {
      title: "Câu hình vẽ: nhận dạng sơ đồ → mode (câu 4.29 → 4.36)",
      cols: ["Câu", "Sơ đồ", "Đáp án"],
      rows: [
        ["4.29", "Trường địa chỉ của lệnh trỏ THẲNG tới ô Toán hạng trong bộ nhớ", "a. Trực tiếp"],
        ["4.30", "Địa chỉ → ô 'địa chỉ của toán hạng' trong bộ nhớ → ô Toán hạng (cũng trong bộ nhớ)", "b. Gián tiếp"],
        ["4.31", "Tên thanh ghi → ô Toán hạng trong tập thanh ghi", "b. Thanh ghi"],
        ["4.32", "Tên thanh ghi → ô 'địa chỉ của toán hạng' trong tập thanh ghi → Toán hạng trong bộ nhớ", "c. Gián tiếp qua thanh ghi"],
        ["4.33", "Register R (tập thanh ghi) + Address A (trong lệnh) → Toán hạng trong bộ nhớ", "d. Dịch chuyển"],
        ["4.34", "Địa chỉ → ô 'địa chỉ của toán hạng' trong tập thanh ghi → Toán hạng trong tập thanh ghi", "a. Không tồn tại"],
        ["4.35", "Tên thanh ghi → ô 'địa chỉ của toán hạng' trong bộ nhớ → Toán hạng trong tập thanh ghi", "b. Không tồn tại"],
        ["4.36", "Register R trỏ vào bộ nhớ + Address A → Toán hạng trong tập thanh ghi", "d. Không tồn tại"]
      ],
      note: "Ba câu 4.34, 4.35, 4.36 có hình giống mode thật nhưng bộ nhớ và tập thanh ghi bị đổi chỗ. Đáp án gốc của cả ba là 'Không tồn tại'."
    },
    {
      title: "PUSH ≠ POP: toán hạng nào được ngầm hiểu",
      cols: ["Lệnh", "Toán hạng ngầm hiểu (ngăn xếp)", "Toán hạng còn lại", "Câu"],
      rows: [
        ["POP DX", "NGUỒN (đỉnh ngăn xếp)", "đích DX", "4.45-d"],
        ["PUSH AX", "ĐÍCH (đỉnh ngăn xếp)", "nguồn AX (mode thanh ghi), nên 'không có toán hạng nguồn' là sai", "4.46-a, 4.46-b, 4.46-c"]
      ]
    },
    {
      title: "Nhóm lệnh: tên lệnh → nhóm",
      cols: ["Lệnh", "Thuộc nhóm", "Câu"],
      rows: [
        ["LOAD", "chuyển dữ liệu", "4.48-b"],
        ["INTERRUPT", "chuyển điều khiển", "4.49-c"],
        ["JUMP", "chuyển điều khiển", "4.52-a"],
        ["ABSOLUTE", "số học", "4.50-a"],
        ["ROTATE", "logic", "4.51-d"]
      ]
    },
    {
      title: "Mã lệnh ≠ toán hạng; số lượng toán hạng",
      cols: ["Ý", "Kết luận", "Câu"],
      rows: [
        ["Cho biết THAO TÁC cần thực hiện", "mã lệnh (toán hạng KHÔNG làm việc này)", "4.25-b, 4.25-c"],
        ["Cho biết NƠI CHỨA dữ liệu cần tác động", "toán hạng", "4.25-d"],
        ["Số toán hạng của lệnh", "0, 1, 2 (và 1, 2, 3): chọn 'Cả a và b đều đúng'", "4.27-d"],
        ["Lệnh có thể có nhiều toán hạng", "đúng", "4.26-d"]
      ]
    }
  ],

  // ---- NHÓM 4: suy luận từ lệnh assembly ----
  calc: {
    has: true,
    note: "Chương 4 không có phép tính số. Câu cần suy luận là câu cho LỆNH ASSEMBLY rồi hỏi mode địa chỉ của toán hạng nguồn / đích.",
    steps: [
      "Tách lệnh thành TOÁN HẠNG ĐÍCH (bên trái dấu phẩy) và TOÁN HẠNG NGUỒN (bên phải).",
      "Hằng số (10, 20, 70) → TỨC THÌ. Hằng số mà đứng ở vị trí đích (SUB 100, CX) → không tồn tại lệnh.",
      "[số] (ví dụ [20], [30], [90], [40], [80]) → TRỰC TIẾP.",
      "[thanh ghi] (ví dụ [BP], [BX]) → GIÁN TIẾP QUA THANH GHI.",
      "[thanh ghi]+số (ví dụ [BX]+50, [SI]+30) → DỊCH CHUYỂN.",
      "Tên thanh ghi trần (AX, BX, CX, DX) → THANH GHI.",
      "PUSH / POP → NGĂN XẾP, toán hạng ngăn xếp được ngầm hiểu."
    ],
    questions: ["4.3", "4.4", "4.6", "4.7", "4.10", "4.13", "4.15", "4.17", "4.37", "4.38", "4.39", "4.40", "4.41", "4.42", "4.43", "4.44", "4.45", "4.46"],
    warning: "4.15: đề cho [CX]+50 và đáp án gốc là 'Không tồn tại'. Trong các lệnh còn lại của chương, thanh ghi trong dấu [ ] là BX, BP, SI."
  },

  questions: [
    {
      id: "4.1", n: 1,
      q: "Có tất cả:",
      opts: ["9 mode địa chỉ", "8 mode địa chỉ", "7 mode địa chỉ", "6 mode địa chỉ"],
      ans: "c", type: "dung", groups: [1],
      key: "có tất cả ... mode địa chỉ",
      tip: "7 mode (danh sách ở 4.47-c)."
    },
    {
      id: "4.2", n: 2,
      q: "Mode địa chỉ tức thì là mode không có đặc điểm sau:",
      opts: [
        "Toán hạng là một phần của lệnh",
        "Toán hạng nằm ngay trong trường địa chỉ",
        "Toán hạng có thể là toán hạng nguồn hoặc đích",
        "Toán hạng chỉ có thể là toán hạng nguồn"
      ],
      ans: "c", type: "sai", groups: [2],
      key: "tức thì ... không có đặc điểm",
      wrong: "có thể là nguồn hoặc đích",
      tip: "Tức thì chỉ làm toán hạng NGUỒN (phương án d). Nên 'nguồn hoặc đích' là đặc điểm mà tức thì không có."
    },
    {
      id: "4.3", n: 3,
      q: "Cho lệnh assembly: ADD BX, 10. Toán hạng nguồn thuộc:",
      opts: ["Mode địa chỉ trực tiếp", "Mode địa chỉ gián tiếp", "Không tồn tại lệnh", "Mode địa chỉ tức thì"],
      ans: "d", type: "dung", groups: [1, 4],
      key: "ADD BX, 10",
      tip: "Nguồn là hằng số 10 → tức thì."
    },
    {
      id: "4.4", n: 4,
      q: "Cho lệnh assembly: SUB 100, CX. Toán hạng nguồn thuộc:",
      opts: ["Mode địa chỉ trực tiếp", "Không tồn tại lệnh", "Mode địa chỉ hằng số", "Mode địa chỉ tức thì"],
      ans: "b", type: "dung", groups: [1, 4],
      key: "SUB 100, CX",
      tip: "Toán hạng ĐÍCH là hằng số 100 (tức thì chỉ làm nguồn) → không tồn tại lệnh."
    },
    {
      id: "4.5", n: 5,
      q: "Mode địa chỉ trực tiếp là mode mà toán hạng là:",
      opts: [
        "Một ngăn nhớ có địa chỉ được chỉ ra trong lệnh",
        "Một ngăn nhớ có địa chỉ ở ngăn nhớ khác",
        "Một thanh ghi",
        "Một ngăn nhớ có địa chỉ nằm trong một thanh ghi"
      ],
      ans: "a", type: "dung", groups: [1],
      key: "trực tiếp ... địa chỉ được chỉ ra trong lệnh",
      tip: "Trực tiếp = địa chỉ ngăn nhớ ghi NGAY TRONG LỆNH."
    },
    {
      id: "4.6", n: 6,
      q: "Cho lệnh assembly: MOV DX, [20]. Toán hạng nguồn thuộc:",
      opts: ["Mode địa chỉ trực tiếp", "Không tồn tại lệnh", "Mode địa chỉ hằng số", "Mode địa chỉ tức thì"],
      ans: "a", type: "dung", groups: [1, 4],
      key: "MOV DX, [20]",
      tip: "[20] là số trong ngoặc vuông → trực tiếp."
    },
    {
      id: "4.7", n: 7,
      q: "Cho lệnh assembly: SUB BX, [30]. Toán hạng nguồn thuộc:",
      opts: ["Không tồn tại lệnh", "Mode địa chỉ gián tiếp", "Mode địa chỉ tức thì", "Mode địa chỉ trực tiếp"],
      ans: "d", type: "dung", groups: [1, 4],
      key: "SUB BX, [30]",
      tip: "[30] → trực tiếp.",
      note: "Bản gốc ghi trùng nhãn 'b.' cho phương án thứ ba (lỗi đánh máy), ở đây đã đánh lại thành a-b-c-d. Đáp án d vẫn là 'Mode địa chỉ trực tiếp'."
    },
    {
      id: "4.8", n: 8,
      q: "Mode địa chỉ gián tiếp là mode mà toán hạng là:",
      opts: [
        "Một ngăn nhớ có địa chỉ được chỉ ra trong lệnh",
        "Một ngăn nhớ có địa chỉ nằm trong ngăn nhớ khác",
        "Một thanh ghi có địa chỉ nằm trong một ngăn nhớ",
        "Một ngăn nhớ có địa chỉ nằm trong một thanh ghi"
      ],
      ans: "b", type: "dung", groups: [1, 3],
      key: "gián tiếp ... địa chỉ nằm trong ngăn nhớ khác",
      tip: "Gián tiếp: địa chỉ nằm trong NGĂN NHỚ khác. Nếu địa chỉ nằm trong THANH GHI thì là gián tiếp qua thanh ghi (4.22-b)."
    },
    {
      id: "4.9", n: 9,
      q: "Mode địa chỉ thanh ghi là mode mà toán hạng là:",
      opts: [
        "Nội dung của ngăn nhớ có địa chỉ được chỉ ra trong lệnh",
        "Nội dung của ngăn nhớ có địa chỉ nằm trong ngăn nhớ khác",
        "Nội dung của thanh ghi",
        "Nội dung của ngăn nhớ có địa chỉ nằm trong một thanh ghi"
      ],
      ans: "c", type: "dung", groups: [1, 3],
      key: "thanh ghi ... nội dung của thanh ghi",
      tip: "Thanh ghi: toán hạng chính là nội dung thanh ghi."
    },
    {
      id: "4.10", n: 10,
      q: "Cho lệnh assembly: ADD AX, CX. Mode địa chỉ của toán nguồn là:",
      opts: ["Tức thì", "Trực tiếp", "Gián tiếp qua thanh ghi", "Thanh ghi"],
      ans: "d", type: "dung", groups: [1, 4],
      key: "ADD AX, CX",
      tip: "CX là tên thanh ghi trần → thanh ghi."
    },
    {
      id: "4.11", n: 11,
      q: "Cho lệnh assembly: SUB CX, [90]. Phát biểu nào sau đây là sai:",
      opts: [
        "Toán hạng đích là mode địa chỉ thanh ghi",
        "Toán hạng nguồn là mode địa chỉ trực tiếp",
        "Toán hạng nguồn là một ngăn nhớ",
        "Toán hạng nguồn là mode gián tiếp qua thanh ghi"
      ],
      ans: "d", type: "sai", groups: [2, 4],
      key: "SUB CX, [90]",
      wrong: "nguồn là gián tiếp qua thanh ghi",
      tip: "[90] là số, không phải thanh ghi → nguồn là trực tiếp. Phương án d sai."
    },
    {
      id: "4.12", n: 12,
      q: "Đối với mode địa chỉ gián tiếp qua thanh ghi, phát biểu nào sau đây là sai:",
      opts: [
        "Toán hạng là một thanh ghi có địa chỉ nằm trong một ngăn nhớ",
        "Toán hạng là một ngăn nhớ có địa chỉ nằm trong một thanh ghi",
        "Toán hạng là nội dung một ngăn nhớ",
        "Thanh ghi tham gia gọi là thanh ghi con trỏ"
      ],
      ans: "a", type: "sai", groups: [2, 3],
      key: "gián tiếp qua thanh ghi ... sai",
      wrong: "thanh ghi có địa chỉ nằm trong ngăn nhớ",
      tip: "Đảo ngược: đúng phải là NGĂN NHỚ có địa chỉ nằm trong THANH GHI (phương án b)."
    },
    {
      id: "4.13", n: 13,
      q: "Cho lệnh assembly: MOV DX, [BP]. Mode địa chỉ của toán hạng nguồn là:",
      opts: ["Thanh ghi", "Gián tiếp", "Gián tiếp qua thanh ghi", "Trực tiếp"],
      ans: "c", type: "dung", groups: [1, 4],
      key: "MOV DX, [BP]",
      tip: "[BP] = thanh ghi trong ngoặc vuông → gián tiếp qua thanh ghi."
    },
    {
      id: "4.14", n: 14,
      q: "Đối với mode địa chỉ dịch chuyển, phát biểu nào sau đây là sai:",
      opts: [
        "Là sự kết hợp: mode gián tiếp qua thanh ghi và mode tức thì",
        "Có sự tham gia của mode địa chỉ trực tiếp",
        "Địa chỉ toán hạng gồm: nội dung thanh ghi + hằng số",
        "Có sự tham gia của mode địa chỉ gián tiếp qua thanh ghi"
      ],
      ans: "a", type: "sai", groups: [2, 3],
      key: "dịch chuyển ... kết hợp",
      wrong: "kết hợp với mode tức thì",
      tip: "Dịch chuyển = gián tiếp qua thanh ghi + TRỰC TIẾP (xem 4.23-a). Chữ 'tức thì' làm phát biểu sai.",
      note: "Câu 4.14 và 4.23 cùng một kiến thức: đáp án gốc chốt dịch chuyển kết hợp với trực tiếp, không phải tức thì."
    },
    {
      id: "4.15", n: 15,
      q: "Cho lệnh assembly: SUB AX, [CX] + 50. Mode địa chỉ của toán hạng nguồn là:",
      opts: ["Dịch chuyển", "Không tồn tại", "Thanh ghi", "Gián tiếp qua thanh ghi"],
      ans: "b", type: "dung", groups: [1, 4],
      key: "SUB AX, [CX] + 50",
      tip: "Đáp án gốc: Không tồn tại. Các lệnh dịch chuyển hợp lệ trong đề dùng [BX]+50, [SI]+30.",
      note: "Đây là câu mẹo: dạng [thanh ghi]+số thường là dịch chuyển, nhưng đề dùng CX và đáp án gốc là 'Không tồn tại'."
    },
    {
      id: "4.16", n: 16,
      q: "Mode địa chỉ ngăn xếp là mode:",
      opts: [
        "Toán hạng được ngầm hiểu",
        "Toán hạng là ngăn nhớ đỉnh ngăn xếp",
        "Cả a và b đều sai",
        "Cả a và b đều đúng"
      ],
      ans: "d", type: "dung", groups: [1],
      key: "ngăn xếp ... ngầm hiểu ... đỉnh ngăn xếp",
      tip: "Ngăn xếp: vừa ngầm hiểu, vừa là ngăn nhớ đỉnh ngăn xếp → 'Cả a và b đều đúng'.",
      note: "Bản gốc ghi 'Cả và b' (thiếu chữ a), ở đây đã sửa thành 'Cả a và b'."
    },
    {
      id: "4.17", n: 17,
      q: "Cho lệnh assembly: POP BX. Phát biểu nào sau đây là đúng:",
      opts: [
        "Đây là mode địa chỉ thanh ghi",
        "Đây là mode địa chỉ gián tiếp qua thanh ghi",
        "Đây là mode địa chỉ ngăn xếp",
        "Cả a và b đều đúng"
      ],
      ans: "c", type: "dung", groups: [1, 4],
      key: "POP BX",
      tip: "POP / PUSH → mode địa chỉ ngăn xếp.",
      note: "Bản gốc ghi 'mode địa ngăn xếp' (thiếu chữ chỉ), ở đây đã sửa."
    },
    {
      id: "4.18", n: 18,
      q: "Mode địa chỉ tức thì là mode:",
      opts: [
        "Toán hạng là hằng số nằm ngay trong lệnh",
        "Toán hạng là hằng số nằm trong một ngăn nhớ",
        "Toán hạng là hằng số nằm trong một thanh ghi",
        "Cả b và c đều đúng"
      ],
      ans: "a", type: "dung", groups: [1],
      key: "tức thì ... hằng số nằm ngay trong lệnh",
      tip: "Tức thì = hằng số NGAY TRONG LỆNH."
    },
    {
      id: "4.19", n: 19,
      q: "Đối với mode địa chỉ trực tiếp, phát biểu nào sau đây là sai:",
      opts: [
        "Toán hạng là nội dung của ngăn nhớ có địa chỉ được chỉ ra trong lệnh",
        "Toán hạng là nội dung của ngăn nhớ",
        "Để tìm được toán hạng, phải biết địa chỉ ngăn nhớ",
        "Để tìm được toán hạng, phải biết địa chỉ thanh ghi"
      ],
      ans: "d", type: "sai", groups: [2],
      key: "trực tiếp ... phải biết địa chỉ",
      wrong: "địa chỉ thanh ghi",
      tip: "Trực tiếp cần biết địa chỉ NGĂN NHỚ, không phải địa chỉ thanh ghi."
    },
    {
      id: "4.20", n: 20,
      q: "Đối với mode địa chỉ gián tiếp, phát biểu nào sau đây là sai:",
      opts: [
        "Toán hạng là nội dung của ngăn nhớ",
        "Toán hạng là nội dung của thanh ghi",
        "Có thể gián tiếp nhiều lần",
        "Tốc độ xử lý chậm"
      ],
      ans: "b", type: "sai", groups: [2, 3],
      key: "gián tiếp ... nội dung của thanh ghi",
      wrong: "toán hạng là nội dung của thanh ghi",
      tip: "Gián tiếp: toán hạng là nội dung NGĂN NHỚ. 'Nội dung thanh ghi' là mode thanh ghi."
    },
    {
      id: "4.21", n: 21,
      q: "Đối với mode địa chỉ thanh ghi, phát biểu nào sau đây là sai:",
      opts: [
        "Toán hạng là nội dung ngăn nhớ có địa chỉ nằm trong thanh ghi",
        "Toán hạng là nội dung của thanh ghi",
        "Không tham chiếu bộ nhớ",
        "Cả b và c đều đúng"
      ],
      ans: "a", type: "sai", groups: [2, 3],
      key: "thanh ghi ... nội dung ngăn nhớ có địa chỉ nằm trong thanh ghi",
      wrong: "nội dung ngăn nhớ có địa chỉ nằm trong thanh ghi",
      tip: "Đó là gián tiếp qua thanh ghi. Mode thanh ghi không tham chiếu bộ nhớ."
    },
    {
      id: "4.22", n: 22,
      q: "Đối với mode địa chỉ gián tiếp qua thanh ghi, phát biểu nào sau đây là đúng:",
      opts: [
        "Toán hạng là một thanh ghi có địa chỉ nằm trong một ngăn nhớ",
        "Toán hạng là một ngăn nhớ có địa chỉ nằm trong một thanh ghi",
        "Toán hạng không phải là nội dung một ngăn nhớ",
        "Thanh ghi tham gia gọi là bộ đếm chương trình"
      ],
      ans: "b", type: "dung", groups: [1, 3],
      key: "gián tiếp qua thanh ghi ... đúng",
      tip: "NGĂN NHỚ có địa chỉ nằm trong THANH GHI. Thanh ghi tham gia là thanh ghi con trỏ (4.12-d), không phải bộ đếm chương trình."
    },
    {
      id: "4.23", n: 23,
      q: "Đối với mode địa chỉ dịch chuyển, phát biểu nào sau đây là đúng:",
      opts: [
        "Là sự kết hợp: mode gián tiếp qua thanh ghi và mode trực tiếp",
        "Có sự tham gia của mode địa chỉ tức thì",
        "Địa chỉ toán hạng không phải là: nội dung thanh ghi + hằng số",
        "Có sự tham gia của mode địa chỉ thanh ghi"
      ],
      ans: "a", type: "dung", groups: [1, 3],
      key: "dịch chuyển ... kết hợp",
      tip: "Dịch chuyển = gián tiếp qua thanh ghi + TRỰC TIẾP.",
      note: "Cùng kiến thức với 4.14."
    },
    {
      id: "4.24", n: 24,
      q: "Đối với mode địa chỉ ngăn xếp, phát biểu nào sau đây là sai:",
      opts: [
        "Toán hạng được ngầm hiểu",
        "Toán hạng là ngăn nhớ đỉnh ngăn xếp",
        "Cả a và b đều sai",
        "Cả a và b đều đúng"
      ],
      ans: "c", type: "sai", groups: [2],
      key: "ngăn xếp ... sai ... cả a và b đều sai",
      wrong: "cả a và b đều sai",
      tip: "a và b đều đúng, nên câu 'Cả a và b đều sai' là phát biểu sai.",
      note: "Bản gốc ghi 'Cả và b đều sai' (thiếu chữ a), ở đây đã sửa."
    },
    {
      id: "4.25", n: 25,
      q: "Đối với lệnh mã máy, phát biểu nào sau đây là sai:",
      opts: [
        "Có 2 thành phần: mã lệnh và các toán hạng",
        "Mã lệnh cho biết thao tác cần thực hiện",
        "Toán hạng cho biết thao tác cần thực hiện",
        "Toán hạng cho biết nơi chứa dữ liệu cần tác động"
      ],
      ans: "c", type: "sai", groups: [2, 3],
      key: "lệnh mã máy ... thao tác cần thực hiện",
      wrong: "toán hạng cho biết thao tác",
      tip: "THAO TÁC do MÃ LỆNH quy định. Toán hạng chỉ nơi chứa dữ liệu."
    },
    {
      id: "4.26", n: 26,
      q: "Trong một lệnh mã máy, phát biểu nào sau đây là đúng:",
      opts: [
        "Có thể có nhiều mã lệnh",
        "Không tồn tại lệnh không có toán hạng",
        "Toán hạng là duy nhất",
        "Có thể có nhiều toán hạng"
      ],
      ans: "d", type: "dung", groups: [1],
      key: "lệnh mã máy ... nhiều toán hạng",
      tip: "Chỉ có thể có NHIỀU TOÁN HẠNG. Mã lệnh thì một, và có lệnh không có toán hạng (4.27-b)."
    },
    {
      id: "4.27", n: 27,
      q: "Đối với lệnh mã máy, số lượng toán hạng có thể là:",
      opts: [
        "1, 2, 3 toán hạng",
        "0, 1, 2 toán hạng",
        "2, 3, 4 toán hạng",
        "Cả a và b đều đúng"
      ],
      ans: "d", type: "dung", groups: [1],
      key: "số lượng toán hạng",
      tip: "Chọn 'Cả a và b đều đúng' (a: 1,2,3; b: 0,1,2)."
    },
    {
      id: "4.28", n: 28,
      q: "Đối với lệnh mã máy, toán hạng không thể là:",
      opts: [
        "Một hằng số",
        "Nội dung của thanh ghi",
        "Nội dung của ngăn nhớ",
        "Nội dung của thanh ghi có địa chỉ nằm trong một ngăn nhớ"
      ],
      ans: "d", type: "sai", groups: [2, 3],
      key: "toán hạng không thể là",
      wrong: "nội dung của thanh ghi có địa chỉ nằm trong một ngăn nhớ",
      tip: "Toán hạng có thể là hằng số, thanh ghi, ngăn nhớ. 'Thanh ghi có địa chỉ nằm trong ngăn nhớ' là cách nói đảo ngược của gián tiếp qua thanh ghi."
    },
    {
      id: "4.29", n: 29,
      q: "Hình vẽ sau là sơ đồ hoạt động của mode địa chỉ:",
      opts: ["Trực tiếp", "Tức thì", "Gián tiếp qua thanh ghi", "Không tồn tại"],
      ans: "a", type: "dung", groups: [3],
      key: "hình: địa chỉ → toán hạng trong bộ nhớ",
      img: "images/chuong4/c4_q29.png",
      imgNote: "Lệnh [Mã lệnh | Địa chỉ]. Mũi tên từ trường Địa chỉ đi thẳng tới ô Toán hạng trong Bộ nhớ.",
      tip: "Địa chỉ trong lệnh trỏ thẳng tới toán hạng trong bộ nhớ → trực tiếp."
    },
    {
      id: "4.30", n: 30,
      q: "Hình vẽ sau là sơ đồ hoạt động của mode địa chỉ:",
      opts: ["Không tồn tại", "Gián tiếp", "Thanh ghi", "Trực tiếp"],
      ans: "b", type: "dung", groups: [3],
      key: "hình: bộ nhớ → ô địa chỉ → toán hạng trong bộ nhớ",
      img: "images/chuong4/c4_q30.png",
      imgNote: "Lệnh [Mã lệnh | Địa chỉ] trỏ tới ô 'Địa chỉ của t/hạng' trong Bộ nhớ. Từ ô đó mũi tên trỏ tiếp tới ô Toán hạng, cũng trong Bộ nhớ.",
      tip: "Hai bước đều trong bộ nhớ → gián tiếp."
    },
    {
      id: "4.31", n: 31,
      q: "Hình vẽ sau là sơ đồ hoạt động của mode địa chỉ:",
      opts: ["Gián tiếp", "Thanh ghi", "Không tồn tại", "Gián tiếp qua thanh ghi"],
      ans: "b", type: "dung", groups: [3],
      key: "hình: tên thanh ghi → toán hạng trong tập thanh ghi",
      img: "images/chuong4/c4_q31.png",
      imgNote: "Lệnh [Mã lệnh | Tên thanh ghi]. Mũi tên trỏ thẳng tới ô Toán hạng trong Tập thanh ghi.",
      tip: "Toán hạng nằm ngay trong tập thanh ghi → thanh ghi."
    },
    {
      id: "4.32", n: 32,
      q: "Hình vẽ sau là sơ đồ hoạt động của mode địa chỉ:",
      opts: ["Tức thì", "Dịch chuyển", "Gián tiếp qua thanh ghi", "Không tồn tại"],
      ans: "c", type: "dung", groups: [3],
      key: "hình: tên thanh ghi → ô địa chỉ (tập thanh ghi) → toán hạng (bộ nhớ)",
      img: "images/chuong4/c4_q32.png",
      imgNote: "Lệnh [Mã lệnh | Tên thanh ghi] trỏ tới ô 'Địa chỉ của t/hạng' trong Tập thanh ghi. Từ ô đó mũi tên trỏ tới ô Toán hạng trong Bộ nhớ.",
      tip: "Thanh ghi chứa địa chỉ, toán hạng nằm ở bộ nhớ → gián tiếp qua thanh ghi."
    },
    {
      id: "4.33", n: 33,
      q: "Hình vẽ sau là sơ đồ hoạt động của mode địa chỉ:",
      opts: ["Không tồn tại", "Trực tiếp", "Gián tiếp qua thanh ghi", "Dịch chuyển"],
      ans: "d", type: "dung", groups: [3],
      key: "hình: Register R + Address A → toán hạng trong bộ nhớ",
      img: "images/chuong4/c4_q33.png",
      imgNote: "Lệnh [Mã lệnh | Register R | Address A]. R chọn ô 'Địa chỉ ngăn nhớ' trong Tập thanh ghi. Giá trị đó cộng (+) với Address A rồi trỏ tới ô Toán hạng trong Bộ nhớ.",
      tip: "Có dấu cộng giữa thanh ghi và địa chỉ A trong lệnh → dịch chuyển."
    },
    {
      id: "4.34", n: 34,
      q: "Hình vẽ sau là sơ đồ hoạt động của mode địa chỉ:",
      opts: ["Không tồn tại", "Gián tiếp qua thanh ghi", "Trực tiếp", "Gián tiếp"],
      ans: "a", type: "dung", groups: [3],
      key: "hình: địa chỉ → ô địa chỉ (tập thanh ghi) → toán hạng (tập thanh ghi)",
      img: "images/chuong4/c4_q34.png",
      imgNote: "Lệnh [Mã lệnh | Địa chỉ] trỏ tới ô 'Địa chỉ của t/hạng' trong Tập thanh ghi. Từ ô đó mũi tên trỏ tới ô Toán hạng cũng trong Tập thanh ghi.",
      tip: "So với 4.30 (gián tiếp, trong bộ nhớ): hình này đặt trong tập thanh ghi. Đáp án gốc: không tồn tại."
    },
    {
      id: "4.35", n: 35,
      q: "Hình vẽ sau là sơ đồ hoạt động của mode địa chỉ:",
      opts: ["Gián tiếp qua ngăn nhớ", "Không tồn tại", "Gián tiếp qua thanh ghi", "Trực tiếp"],
      ans: "b", type: "dung", groups: [3],
      key: "hình: tên thanh ghi → ô địa chỉ (bộ nhớ) → toán hạng (tập thanh ghi)",
      img: "images/chuong4/c4_q35.png",
      imgNote: "Lệnh [Mã lệnh | Tên thanh ghi] trỏ tới ô 'Địa chỉ của t/hạng' trong Bộ nhớ. Từ ô đó mũi tên trỏ tới ô Toán hạng trong Tập thanh ghi.",
      tip: "So với 4.32 (gián tiếp qua thanh ghi): hình này đảo bộ nhớ và tập thanh ghi. Đáp án gốc: không tồn tại."
    },
    {
      id: "4.36", n: 36,
      q: "Hình vẽ sau là sơ đồ hoạt động của mode địa chỉ:",
      opts: ["Dịch chuyển", "Gián tiếp qua thanh ghi", "Trực tiếp", "Không tồn tại"],
      ans: "d", type: "dung", groups: [3],
      key: "hình: Register R + Address A → toán hạng trong tập thanh ghi",
      img: "images/chuong4/c4_q36.png",
      imgNote: "Lệnh [Mã lệnh | Register R | Address A]. R chọn ô 'Địa chỉ ngăn nhớ' trong Bộ nhớ. Giá trị đó cộng (+) với Address A rồi trỏ tới ô Toán hạng trong Tập thanh ghi.",
      tip: "So với 4.33 (dịch chuyển): hình này đảo bộ nhớ và tập thanh ghi. Đáp án gốc: không tồn tại."
    },
    {
      id: "4.37", n: 37,
      q: "Cho lệnh assembly: ADD CX, 20. Phát biểu nào sau đây là đúng:",
      opts: [
        "Toán hạng nguồn thuộc mode địa chỉ tức thì",
        "Toán hạng nguồn thuộc mode địa chỉ trực tiếp",
        "Toán hạng đích thuộc mode địa chỉ gián tiếp qua thanh ghi",
        "Toán hạng đích không thuộc mode địa chỉ thanh ghi"
      ],
      ans: "a", type: "dung", groups: [1, 4],
      key: "ADD CX, 20",
      tip: "Nguồn là hằng số 20 → tức thì. Đích CX là thanh ghi."
    },
    {
      id: "4.38", n: 38,
      q: "Cho lệnh assembly: SUB CX, 70. Phát biểu nào sau đây là sai:",
      opts: [
        "Toán hạng nguồn thuộc mode địa chỉ tức thì",
        "Toán hạng nguồn không thuộc mode địa chỉ trực tiếp",
        "Toán hạng đích không thuộc mode địa chỉ thanh ghi",
        "Toán hạng đích không thuộc mode địa chỉ gián tiếp"
      ],
      ans: "c", type: "sai", groups: [2, 4],
      key: "SUB CX, 70",
      wrong: "đích không thuộc mode thanh ghi",
      tip: "Đích CX chính là mode thanh ghi, nên phát biểu 'không thuộc mode thanh ghi' sai."
    },
    {
      id: "4.39", n: 39,
      q: "Cho lệnh assembly: ADD DX, [40]. Phát biểu nào sau đây là đúng:",
      opts: [
        "Toán hạng nguồn thuộc mode địa chỉ tức thì",
        "Toán hạng nguồn không thuộc mode địa chỉ trực tiếp",
        "Toán hạng đích không thuộc mode địa chỉ thanh ghi",
        "Toán hạng đích thuộc mode địa chỉ thanh ghi"
      ],
      ans: "d", type: "dung", groups: [1, 4],
      key: "ADD DX, [40]",
      tip: "Nguồn [40] là trực tiếp; đích DX là thanh ghi."
    },
    {
      id: "4.40", n: 40,
      q: "Cho lệnh assembly: MOV BX, [80]. Phát biểu nào sau đây là sai:",
      opts: [
        "Toán hạng nguồn thuộc mode địa chỉ thanh ghi",
        "Toán hạng nguồn thuộc mode địa chỉ trực tiếp",
        "Toán hạng đích không thuộc mode địa chỉ dịch chuyển",
        "Toán hạng đích không thuộc mode địa chỉ trực tiếp"
      ],
      ans: "a", type: "sai", groups: [2, 4],
      key: "MOV BX, [80]",
      wrong: "nguồn thuộc mode thanh ghi",
      tip: "Nguồn [80] là trực tiếp, không phải thanh ghi."
    },
    {
      id: "4.41", n: 41,
      q: "Cho lệnh assembly: SUB AX, [BX]. Phát biểu nào sau đây là sai:",
      opts: [
        "Toán hạng nguồn thuộc mode địa chỉ thanh ghi",
        "Toán hạng nguồn thuộc mode địa chỉ gián tiếp qua thanh ghi",
        "Toán hạng đích không thuộc mode địa chỉ dịch chuyển",
        "Toán hạng đích không thuộc mode địa chỉ gián tiếp"
      ],
      ans: "a", type: "sai", groups: [2, 4],
      key: "SUB AX, [BX]",
      wrong: "nguồn thuộc mode thanh ghi",
      tip: "Nguồn [BX] là gián tiếp qua thanh ghi (phương án b), không phải thanh ghi."
    },
    {
      id: "4.42", n: 42,
      q: "Cho lệnh assembly: ADD AX, [BP]. Phát biểu nào sau đây là đúng:",
      opts: [
        "Toán hạng nguồn thuộc mode địa chỉ thanh ghi",
        "Toán hạng nguồn thuộc mode địa chỉ gián tiếp qua thanh ghi",
        "Toán hạng đích không thuộc mode địa chỉ thanh ghi",
        "Toán hạng đích thuộc mode địa chỉ gián tiếp qua thanh ghi"
      ],
      ans: "b", type: "dung", groups: [1, 4],
      key: "ADD AX, [BP]",
      tip: "Nguồn [BP] → gián tiếp qua thanh ghi. Đích AX là thanh ghi."
    },
    {
      id: "4.43", n: 43,
      q: "Cho lệnh assembly: MOV AX, [BX]+50. Phát biểu nào sau đây là sai:",
      opts: [
        "Toán hạng nguồn thuộc mode địa chỉ dịch chuyển",
        "Toán hạng đích không thuộc mode địa chỉ dịch chuyển",
        "Toán hạng nguồn thuộc mode địa chỉ tức thì",
        "Toán hạng đích không thuộc mode địa chỉ gián tiếp"
      ],
      ans: "c", type: "sai", groups: [2, 4],
      key: "MOV AX, [BX]+50",
      wrong: "nguồn thuộc mode tức thì",
      tip: "Nguồn [BX]+50 là dịch chuyển, không phải tức thì."
    },
    {
      id: "4.44", n: 44,
      q: "Cho lệnh assembly: ADD DX, [SI]+30. Phát biểu nào sau đây là đúng:",
      opts: [
        "Toán hạng nguồn thuộc mode địa chỉ dịch chuyển",
        "Toán hạng đích thuộc mode địa chỉ trực tiếp",
        "Toán hạng nguồn thuộc mode địa chỉ tức thì",
        "Toán hạng đích thuộc mode địa chỉ gián tiếp"
      ],
      ans: "a", type: "dung", groups: [1, 4],
      key: "ADD DX, [SI]+30",
      tip: "Nguồn [SI]+30 → dịch chuyển."
    },
    {
      id: "4.45", n: 45,
      q: "Cho lệnh assembly: POP DX. Phát biểu nào sau đây là đúng:",
      opts: [
        "Không có toán hạng nguồn",
        "Toán hạng đích thuộc mode địa chỉ trực tiếp",
        "Toán hạng đích được ngầm hiểu",
        "Toán hạng nguồn được ngầm hiểu"
      ],
      ans: "d", type: "dung", groups: [1, 3, 4],
      key: "POP DX",
      tip: "POP: NGUỒN (đỉnh ngăn xếp) được ngầm hiểu; đích là DX. Ngược lại với PUSH (4.46)."
    },
    {
      id: "4.46", n: 46,
      q: "Cho lệnh assembly: PUSH AX. Phát biểu nào sau đây là sai:",
      opts: [
        "Không có toán hạng nguồn",
        "Toán hạng đích được ngầm hiểu",
        "Toán hạng nguồn thuộc mode địa chỉ thanh ghi",
        "Toán hạng đích thuộc mode địa chỉ stack"
      ],
      ans: "a", type: "sai", groups: [2, 3, 4],
      key: "PUSH AX",
      wrong: "không có toán hạng nguồn",
      tip: "PUSH AX có nguồn là AX (mode thanh ghi); đích là ngăn xếp (ngầm hiểu)."
    },
    {
      id: "4.47", n: 47,
      q: "Tất cả có các mode địa chỉ sau đây:",
      opts: [
        "Tức thì, gián tiếp, thanh ghi, ngăn xếp, gián tiếp qua ngăn xếp, ngăn nhớ, con trỏ",
        "Gián tiếp, gián tiếp qua thanh ghi, trực tiếp, dịch chuyển, ngăn xếp, con trỏ, thanh ghi",
        "Tức thì, gián tiếp, thanh ghi, dịch chuyển, ngăn xếp, trực tiếp, gián tiếp qua thanh ghi",
        "Tức thì, gián tiếp qua con trỏ, thanh ghi, ngăn xếp, dịch chuyển, con trỏ, ngăn nhớ"
      ],
      ans: "c", type: "dung", groups: [1],
      key: "tất cả các mode địa chỉ",
      tip: "7 mode: tức thì, trực tiếp, gián tiếp, thanh ghi, gián tiếp qua thanh ghi, dịch chuyển, ngăn xếp. Không có mode 'con trỏ' hay 'ngăn nhớ'."
    },
    {
      id: "4.48", n: 48,
      q: "Xét lệnh LOAD. Lệnh này thuộc:",
      opts: ["Nhóm lệnh số học", "Nhóm lệnh chuyển dữ liệu", "Nhóm lệnh chuyển điều khiển", "Nhóm lệnh vào/ra"],
      ans: "b", type: "dung", groups: [1],
      key: "lệnh LOAD",
      tip: "LOAD → chuyển dữ liệu."
    },
    {
      id: "4.49", n: 49,
      q: "Xét lệnh INTERRUPT. Lệnh này thuộc:",
      opts: ["Nhóm lệnh số học", "Nhóm lệnh chuyển dữ liệu", "Nhóm lệnh chuyển điều khiển", "Nhóm lệnh vào/ra"],
      ans: "c", type: "dung", groups: [1],
      key: "lệnh INTERRUPT",
      tip: "INTERRUPT → chuyển điều khiển."
    },
    {
      id: "4.50", n: 50,
      q: "Xét lệnh ABSOLUTE. Lệnh này thuộc:",
      opts: ["Nhóm lệnh số học", "Nhóm lệnh vào/ra", "Nhóm lệnh điều khiển hệ thống", "Nhóm lệnh logic"],
      ans: "a", type: "dung", groups: [1],
      key: "lệnh ABSOLUTE",
      tip: "ABSOLUTE → số học."
    },
    {
      id: "4.51", n: 51,
      q: "Xét lệnh ROTATE. Lệnh này thuộc:",
      opts: ["Nhóm lệnh chuyển điều khiển", "Nhóm lệnh điều khiển hệ thống", "Nhóm lệnh quan hệ", "Nhóm lệnh logic"],
      ans: "d", type: "dung", groups: [1],
      key: "lệnh ROTATE",
      tip: "ROTATE → logic."
    },
    {
      id: "4.52", n: 52,
      q: "Xét lệnh JUMP. Lệnh này thuộc:",
      opts: ["Nhóm lệnh chuyển điều khiển", "Nhóm lệnh quan hệ", "Nhóm lệnh vào/ra", "Nhóm lệnh số học"],
      ans: "a", type: "dung", groups: [1],
      key: "lệnh JUMP",
      tip: "JUMP → chuyển điều khiển."
    }
  ].map(function (x) {
    return Object.assign({ img: null, imgNote: "", review: false, note: "", wrong: "" }, x);
  })
};
