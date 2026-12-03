// data/chuong3.js — CHƯƠNG 3. BỘ XỬ LÝ (32 câu)
// Nguồn: De_Thi_KTMT_-_HN.pdf + dap_an_KTMT.pdf
// type: "dung" = đề hỏi chọn ĐÚNG | "sai" = đề hỏi chọn SAI / KHÔNG PHẢI
// groups: 1 = nhìn từ khóa | 2 = đề hỏi sai | 3 = cặp đối lập | 4 = tính toán / suy luận
// review: true = đáp án cần kiểm tra lại (xem note)

window.KTMT_DATA = window.KTMT_DATA || {};

window.KTMT_DATA[3] = {
  chapter: 3,
  title: "Bộ xử lý",
  total: 32,
  groupNames: {
    1: "Nhìn từ khóa → khoanh luôn",
    2: "Đề hỏi SAI / KHÔNG PHẢI → tìm từ khóa lỗi",
    3: "Cặp từ khóa đối lập / gần giống nhau",
    4: "Câu phải tính toán / suy luận"
  },

  // ---- NHÓM 3: cặp đối lập ----
  pairs: [
    {
      title: "CF (carry) ≠ OF (overflow)",
      cols: ["Cờ", "Được thiết lập khi", "Là cờ báo tràn cho", "Câu"],
      rows: [
        ["CF", "phép toán có nhớ ra khỏi bit cao nhất", "số KHÔNG dấu", "3.29-a, 3.30-d"],
        ["OF", "cộng hai số CÙNG dấu cho kết quả KHÁC dấu", "số CÓ dấu", "3.31-b, 3.32-c"]
      ]
    },
    {
      title: "Ba công đoạn dễ lẫn thứ tự: nhận lệnh / nhận dữ liệu / ghi dữ liệu",
      cols: ["Công đoạn", "Thứ tự", "Câu"],
      rows: [
        ["Nhận lệnh", "Bộ đếm chương trình → Bộ nhớ → thanh ghi lệnh", "3.4-a"],
        ["Nhận dữ liệu", "Địa chỉ → ngăn nhớ → tập thanh ghi", "3.6-b"],
        ["Ghi dữ liệu", "Địa chỉ → tập thanh ghi → ngăn nhớ (đáp án gốc, xem 3.8)", "3.8-a"]
      ]
    },
    {
      title: "Nhận lệnh tại đâu ≠ nhận dữ liệu tại đâu",
      cols: ["Hỏi", "Đáp án", "Câu"],
      rows: [
        ["Bộ xử lý NHẬN LỆNH tại", "Bộ nhớ", "3.9-b"],
        ["Bộ xử lý NHẬN DỮ LIỆU tại", "Bộ nhớ hoặc thiết bị ngoại vi", "3.10-a"]
      ]
    },
    {
      title: "Tín hiệu điều khiển: trong CPU / từ CPU ra bus / từ bus vào CPU",
      cols: ["Loại", "Có", "Không có", "Câu"],
      rows: [
        ["Bên trong CPU", "thanh ghi → ALU; ALU → thanh ghi; ALU thực hiện lệnh", "'từ CPU ra thanh ghi'", "3.20-b, 3.21-a"],
        ["Từ CPU ra bus hệ thống", "đọc/ghi ngăn nhớ; đọc/ghi cổng vào/ra", "ghi dữ liệu vào thanh ghi; xử lý tín hiệu từ bên ngoài", "3.22-b, 3.23-c"],
        ["Từ bus hệ thống đến CPU", "xin ngắt; xin nhường bus", "trả lời đồng ý nhường bus (do CPU phát ra), đọc ngăn nhớ", "3.24-c, 3.25-d"]
      ]
    },
    {
      title: "Ngăn xếp: LIFO, không phải FIFO",
      cols: ["Ý", "Đúng/Sai", "Câu"],
      rows: [
        ["Cấu trúc LIFO", "đúng", "3.17-b"],
        ["Cấu trúc FIFO", "SAI (đáp án câu 3.17)", "3.17-a"],
        ["Con trỏ ngăn xếp luôn trỏ đỉnh ngăn xếp; cất thêm thông tin thì con trỏ giảm", "đúng", "3.17-c, 3.17-d"]
      ]
    }
  ],

  // ---- NHÓM 4 ----
  calc: {
    has: false,
    note: "Chương 3 không có câu tính toán. Chỉ có câu thuộc lý thuyết / thứ tự công đoạn."
  },

  questions: [
    {
      id: "3.1", n: 1,
      q: "Phát biểu nào dưới đây là sai:",
      opts: [
        "Bộ xử lý điều khiển hoạt động của máy tính",
        "Bộ xử lý hoạt động theo chương trình nằm sẵn trong bộ nhớ",
        "Bộ xử lý được cấu tạo bởi hai thành phần",
        "Bộ xử lý được cấu tạo bởi ba thành phần"
      ],
      ans: "c", type: "sai", groups: [2],
      key: "cấu tạo bởi ... thành phần",
      wrong: "hai thành phần",
      tip: "Bộ xử lý gồm 3 thành phần: khối điều khiển, ALU, các thanh ghi (xem 1.4-b)."
    },
    {
      id: "3.2", n: 2,
      q: "Để thực hiện 1 lệnh, bộ xử lý phải trải qua:",
      opts: ["8 công đoạn", "7 công đoạn", "6 công đoạn", "5 công đoạn"],
      ans: "d", type: "dung", groups: [1],
      key: "trải qua ... công đoạn",
      tip: "5 công đoạn: nhận lệnh → giải mã → nhận dữ liệu → xử lý → ghi dữ liệu (xem 3.3-b)."
    },
    {
      id: "3.3", n: 3,
      q: "Xét các công đoạn của bộ xử lý, thứ tự nào là đúng:",
      opts: [
        "Giải mã lệnh → nhận dữ liệu → xử lý dữ liệu → ghi dữ liệu → nhận lệnh",
        "Nhận lệnh → giải mã lệnh → nhận dữ liệu → xử lý dữ liệu → ghi dữ liệu",
        "Nhận lệnh → nhận dữ liệu → giải mã lệnh → xử lý dữ liệu → ghi dữ liệu",
        "Nhận dữ liệu → xử lý dữ liệu → nhận lệnh → giải mã lệnh → ghi dữ liệu"
      ],
      ans: "b", type: "dung", groups: [1],
      key: "thứ tự các công đoạn",
      tip: "Nhận lệnh → giải mã → nhận dữ liệu → xử lý → ghi."
    },
    {
      id: "3.4", n: 4,
      q: "Với công đoạn nhận lệnh của CPU, thứ tự thực hiện là:",
      opts: [
        "Bộ đếm chương trình → Bộ nhớ → thanh ghi lệnh",
        "Bộ nhớ → Bộ đếm chương trình → thanh ghi lệnh",
        "Bộ nhớ → thanh ghi lệnh → bộ đếm chương trình",
        "Bộ đếm chương trình → thanh ghi lệnh → bộ nhớ"
      ],
      ans: "a", type: "dung", groups: [1, 3],
      key: "công đoạn nhận lệnh",
      tip: "Bắt đầu từ bộ đếm chương trình, kết thúc ở thanh ghi lệnh."
    },
    {
      id: "3.5", n: 5,
      q: "Với công đoạn giải mã lệnh của CPU, thứ tự thực hiện là:",
      opts: [
        "Thanh ghi lệnh → giải mã → khối điều khiển → tín hiệu điều khiển",
        "Thanh ghi lệnh → khối điều khiển → tín hiệu điều khiển → giải mã",
        "Khối điều khiển → thanh ghi lệnh → giải mã → tín hiệu điều khiển",
        "Thanh ghi lệnh → khối điều khiển → giải mã → tín hiệu điều khiển"
      ],
      ans: "d", type: "dung", groups: [1],
      key: "công đoạn giải mã lệnh",
      tip: "Thanh ghi lệnh → khối điều khiển → giải mã → tín hiệu điều khiển."
    },
    {
      id: "3.6", n: 6,
      q: "Với công đoạn nhận dữ liệu của CPU, thứ tự thực hiện là:",
      opts: [
        "Địa chỉ → tập thanh ghi → ngăn nhớ",
        "Địa chỉ → ngăn nhớ → tập thanh ghi",
        "Tập thanh ghi → địa chỉ → ngăn nhớ",
        "Ngăn nhớ → tập thanh ghi → địa chỉ"
      ],
      ans: "b", type: "dung", groups: [1, 3],
      key: "công đoạn nhận dữ liệu",
      tip: "Địa chỉ → ngăn nhớ → tập thanh ghi. So sánh với ghi dữ liệu ở 3.8."
    },
    {
      id: "3.7", n: 7,
      q: "Với công đoạn xử lý dữ liệu của CPU, thứ tự thực hiện là:",
      opts: [
        "Thực hiện phép toán → ALU → thanh ghi dữ liệu",
        "Thực hiện phép toán → thanh ghi dữ liệu → ALU",
        "ALU → thực hiện phép toán → thanh ghi dữ liệu",
        "ALU → thanh ghi dữ liệu → thực hiện phép toán"
      ],
      ans: "c", type: "dung", groups: [1],
      key: "công đoạn xử lý dữ liệu",
      tip: "ALU → thực hiện phép toán → thanh ghi dữ liệu."
    },
    {
      id: "3.8", n: 8,
      q: "Với công đoạn ghi dữ liệu của CPU, thứ tự thực hiện là:",
      opts: [
        "Địa chỉ → tập thanh ghi → ngăn nhớ",
        "Địa chỉ → ngăn nhớ → tập thanh ghi",
        "Tập thanh ghi → địa chỉ → ngăn nhớ",
        "Tập thanh ghi → ngăn nhớ → địa chỉ"
      ],
      ans: "a", type: "dung", groups: [1, 3],
      key: "công đoạn ghi dữ liệu",
      tip: "Theo đáp án gốc: Địa chỉ → tập thanh ghi → ngăn nhớ (bắt đầu bằng ĐỊA CHỈ, giống nhận dữ liệu nhưng đảo hai bước sau).",
      review: true,
      note: "Đáp án gốc là a ở cả hai file đáp án. Dễ nhầm với c (dữ liệu đi từ thanh ghi sang ngăn nhớ). Nên đối chiếu lại với bài giảng của thầy/cô."
    },
    {
      id: "3.9", n: 9,
      q: "Bộ xử lý nhận lệnh tại:",
      opts: ["Bộ nhớ hoặc thiết bị ngoại vi", "Bộ nhớ", "Thiết bị ngoại vi", "CPU"],
      ans: "b", type: "dung", groups: [1, 3],
      key: "nhận lệnh tại",
      tip: "Lệnh chỉ nằm ở bộ nhớ. Khác 3.10 (dữ liệu: bộ nhớ hoặc thiết bị ngoại vi)."
    },
    {
      id: "3.10", n: 10,
      q: "Bộ xử lý nhận dữ liệu tại:",
      opts: ["Bộ nhớ hoặc thiết bị ngoại vi", "Bộ nhớ", "Thiết bị ngoại vi", "CPU"],
      ans: "a", type: "dung", groups: [1, 3],
      key: "nhận dữ liệu tại",
      tip: "Dữ liệu: bộ nhớ HOẶC thiết bị ngoại vi. Khác 3.9 (lệnh: chỉ bộ nhớ)."
    },
    {
      id: "3.11", n: 11,
      q: "Đối với nhiệm vụ của khối điều khiển (trong CPU), phát biểu nào sau đây là sai:",
      opts: [
        "Điều khiển nhận lệnh tiếp theo từ bộ nhớ, đưa vào thanh ghi lệnh",
        "Tăng nội dung của PC để trỏ vào lệnh tiếp theo",
        "Vận chuyển lệnh từ thanh ghi ra bộ nhớ",
        "Phát ra các tín hiệu điều khiển thực hiện lệnh"
      ],
      ans: "c", type: "sai", groups: [2],
      key: "nhiệm vụ khối điều khiển",
      wrong: "vận chuyển lệnh từ thanh ghi ra bộ nhớ",
      tip: "Lệnh đi từ bộ nhớ VÀO thanh ghi lệnh (xem phương án a), không đi ngược ra bộ nhớ."
    },
    {
      id: "3.12", n: 12,
      q: "Đối với khối điều khiển (trong CPU), phát biểu nào sau đây là sai:",
      opts: [
        "Điều khiển các tín hiệu bên trong và bên ngoài bộ xử lý",
        "Điều khiển các thanh ghi và ALU",
        "Điều khiển bộ nhớ và modul vào ra",
        "Chỉ điều khiển các thanh ghi và ALU"
      ],
      ans: "d", type: "sai", groups: [2],
      key: "khối điều khiển ... chỉ điều khiển",
      wrong: "chỉ",
      tip: "Từ 'Chỉ' làm hẹp phạm vi. Khối điều khiển còn điều khiển cả bộ nhớ và modul vào/ra (phương án c)."
    },
    {
      id: "3.13", n: 13,
      q: "Đối với khối ALU (trong CPU), phát biểu nào sau đây là đúng:",
      opts: [
        "Thực hiện các phép toán số học",
        "Thực hiện các phép toán logic",
        "Cả a và b",
        "Không thực hiện phép quay bit"
      ],
      ans: "c", type: "dung", groups: [1],
      key: "ALU ... đúng",
      tip: "ALU làm cả số học và logic nên chọn 'Cả a và b'."
    },
    {
      id: "3.14", n: 14,
      q: "Đối với các thanh ghi (trong CPU), phát biểu nào sau đây là sai:",
      opts: [
        "Chứa các thông tin tạm thời",
        "Là mức đầu tiên của hệ thống nhớ",
        "Nằm trong bộ xử lý",
        "Người lập trình có thể thay đổi nội dung của mọi thanh ghi"
      ],
      ans: "d", type: "sai", groups: [2],
      key: "thanh ghi ... mọi thanh ghi",
      wrong: "mọi thanh ghi",
      tip: "Từ 'mọi' sai: có loại thanh ghi không lập trình được (xem 3.27-a)."
    },
    {
      id: "3.15", n: 15,
      q: "Đối với các thanh ghi địa chỉ (trong CPU), phát biểu nào sau đây là đúng:",
      opts: ["Có tất cả 2 loại", "Có ít nhất 3 loại", "Có nhiều hơn 4 loại", "Chỉ có 1 loại"],
      ans: "b", type: "dung", groups: [1],
      key: "thanh ghi địa chỉ ... loại",
      tip: "Có ÍT NHẤT 3 loại (bộ đếm chương trình, con trỏ dữ liệu, con trỏ ngăn xếp, xem 3.16)."
    },
    {
      id: "3.16", n: 16,
      q: "Đối với các thanh ghi địa chỉ (trong CPU), phát biểu nào sau đây là sai:",
      opts: [
        "Bộ đếm chương trình quản lý địa chỉ vùng lệnh",
        "Vùng dữ liệu được quản lý bởi thanh ghi con trỏ dữ liệu",
        "Vùng lệnh không cần thanh ghi quản lý",
        "Con trỏ ngăn xếp chứa địa chỉ ngăn xếp"
      ],
      ans: "c", type: "sai", groups: [2],
      key: "thanh ghi địa chỉ ... vùng lệnh",
      wrong: "không cần thanh ghi quản lý",
      tip: "Vùng lệnh được quản lý bởi bộ đếm chương trình (phương án a)."
    },
    {
      id: "3.17", n: 17,
      q: "Đối với ngăn xếp (stack), phát biểu nào sau đây là sai:",
      opts: [
        "Là vùng nhớ có cấu trúc FIFO",
        "Là vùng nhớ có cấu trúc LIFO",
        "Con trỏ ngăn xếp luôn trỏ vào đỉnh ngăn xếp",
        "Khi cất thêm thông tin vào ngăn xếp, con trỏ ngăn xếp giảm"
      ],
      ans: "a", type: "sai", groups: [2, 3],
      key: "ngăn xếp ... FIFO / LIFO",
      wrong: "FIFO",
      tip: "Ngăn xếp là LIFO. FIFO là phát biểu sai."
    },
    {
      id: "3.18", n: 18,
      q: "Phát biểu nào sau đây là sai:",
      opts: [
        "Thanh ghi trạng thái còn gọi là thanh ghi cờ",
        "Thanh ghi trạng thái chứa các trạng thái xử lý",
        "Có hai loại cờ",
        "Chỉ có một loại cờ"
      ],
      ans: "d", type: "sai", groups: [2],
      key: "thanh ghi trạng thái / cờ ... chỉ có một loại",
      wrong: "chỉ có một loại cờ",
      tip: "Có hai loại cờ (phương án c): cờ phép toán và cờ điều khiển (xem 3.28-c)."
    },
    {
      id: "3.19", n: 19,
      q: "Đối với khối điều khiển trong CPU, phát biểu nào sau đây là đúng:",
      opts: [
        "Tiếp nhận tín hiệu từ CPU đến",
        "Không tiếp nhận tín hiệu từ TBNV",
        "Giải mã lệnh được chuyển từ thanh ghi trạng thái đến",
        "Giải mã lệnh được chuyển từ thanh ghi lệnh đến"
      ],
      ans: "d", type: "dung", groups: [1],
      key: "khối điều khiển ... giải mã lệnh",
      tip: "Lệnh để giải mã đến từ thanh ghi LỆNH (không phải thanh ghi trạng thái)."
    },
    {
      id: "3.20", n: 20,
      q: "Xét các tín hiệu điều khiển bên trong CPU, phát biểu nào sau đây là đúng:",
      opts: [
        "Điều khiển chuyển dữ liệu từ bộ nhớ ra TBNV",
        "Điều khiển chuyển dữ liệu từ thanh ghi vào ALU",
        "Điều khiển chuyển dữ liệu từ ALU ra bộ nhớ",
        "Điều khiển chuyển dữ liệu từ CPU vào ALU"
      ],
      ans: "b", type: "dung", groups: [1, 3],
      key: "tín hiệu điều khiển bên trong CPU",
      tip: "Bên trong CPU: thanh ghi → ALU. Bộ nhớ và TBNV nằm ngoài CPU."
    },
    {
      id: "3.21", n: 21,
      q: "Xét các tín hiệu điều khiển bên trong CPU, phát biểu nào sau đây là sai:",
      opts: [
        "Điều khiển chuyển dữ liệu từ CPU ra thanh ghi",
        "Điều khiển chuyển dữ liệu từ thanh ghi vào ALU",
        "Điều khiển chuyển dữ liệu từ ALU ra thanh ghi",
        "Điều khiển ALU thực hiện lệnh"
      ],
      ans: "a", type: "sai", groups: [2, 3],
      key: "bên trong CPU ... từ CPU ra thanh ghi",
      wrong: "từ CPU ra thanh ghi",
      tip: "Thanh ghi nằm trong CPU nên không có 'từ CPU ra thanh ghi'. Ba phương án còn lại đều là luồng bên trong CPU."
    },
    {
      id: "3.22", n: 22,
      q: "Xét các tín hiệu điều khiển từ CPU ra bus hệ thống, phát biểu nào sau đây là đúng:",
      opts: [
        "Điều khiển đọc dữ liệu từ ALU",
        "Điều khiển đọc/ghi ngăn nhớ",
        "Điều khiển chuyển dữ liệu từ ALU vào thanh ghi",
        "Điều khiển ghi dữ liệu vào ALU"
      ],
      ans: "b", type: "dung", groups: [1, 3],
      key: "từ CPU ra bus hệ thống",
      tip: "Ra bus hệ thống: đọc/ghi ngăn nhớ (hoặc cổng vào/ra). ALU, thanh ghi là bên trong CPU."
    },
    {
      id: "3.23", n: 23,
      q: "Xét các tín hiệu điều khiển từ CPU ra bus hệ thống, phát biểu nào sau đây là sai:",
      opts: [
        "Điều khiển đọc/ghi cổng vào/ra",
        "Điều khiển đọc/ghi ngăn nhớ",
        "Điều khiển ghi dữ liệu vào các thanh ghi",
        "Xử lý các tín hiệu từ bên ngoài gửi đến"
      ],
      ans: "c", type: "sai", groups: [2, 3],
      key: "từ CPU ra bus hệ thống ... ghi vào các thanh ghi",
      wrong: "ghi dữ liệu vào các thanh ghi",
      tip: "Ghi vào thanh ghi là tín hiệu bên trong CPU, không ra bus hệ thống."
    },
    {
      id: "3.24", n: 24,
      q: "Xét các tín hiệu điều khiển từ bus hệ thống đến CPU, phát biểu nào sau đây là đúng:",
      opts: [
        "Tín hiệu điều khiển ghi ngăn nhớ",
        "Tín hiệu điều khiển đọc ngăn nhớ",
        "Tín hiệu xin ngắt",
        "Tín hiệu chấp nhận ngắt"
      ],
      ans: "c", type: "dung", groups: [1, 3],
      key: "từ bus hệ thống đến CPU",
      tip: "Từ bus VÀO CPU: xin ngắt (INTR), xin nhường bus (HOLD). Đọc/ghi ngăn nhớ và chấp nhận ngắt (INTA) do CPU phát ra."
    },
    {
      id: "3.25", n: 25,
      q: "Xét các tín hiệu điều khiển từ bus hệ thống đến CPU, phát biểu nào sau đây là sai:",
      opts: [
        "Tín hiệu xin nhường bus",
        "Không phải là tín hiệu điều khiển đọc ngăn nhớ",
        "Tín hiệu xin ngắt",
        "Tín hiệu trả lời đồng ý nhường bus"
      ],
      ans: "d", type: "sai", groups: [2, 3],
      key: "từ bus hệ thống đến CPU ... trả lời đồng ý nhường bus",
      wrong: "trả lời đồng ý nhường bus",
      tip: "'Trả lời đồng ý nhường bus' là HLDA, do CPU phát ra (xem 1.31-d), không phải tín hiệu đến CPU."
    },
    {
      id: "3.26", n: 26,
      q: "Đối với khối ALU (trong CPU), phát biểu nào sau đây là sai:",
      opts: [
        "Thực hiện phép dịch bit",
        "Thực hiện phép so sánh hai đại lượng",
        "Thực hiện phép lấy căn bậc hai",
        "Thực hiện phép cộng và trừ"
      ],
      ans: "c", type: "sai", groups: [2],
      key: "ALU ... sai",
      wrong: "phép lấy căn bậc hai",
      tip: "ALU làm dịch bit, so sánh, cộng/trừ. Lấy căn bậc hai không nằm trong danh sách."
    },
    {
      id: "3.27", n: 27,
      q: "Đối với các thanh ghi (trong CPU), phát biểu nào sau đây là đúng:",
      opts: [
        "Có loại thanh ghi không lập trình được",
        "Mọi thanh ghi đều có thể lập trình được",
        "Chứa lệnh vừa được xử lý xong",
        "Chứa trạng thái của các TBNV"
      ],
      ans: "a", type: "dung", groups: [1],
      key: "thanh ghi ... lập trình được",
      tip: "Có loại KHÔNG lập trình được. 'Mọi thanh ghi đều lập trình được' là sai (liên quan 3.14-d)."
    },
    {
      id: "3.28", n: 28,
      q: "Đối với thanh ghi trạng thái (trong CPU), phát biểu nào sau đây là đúng:",
      opts: [
        "Không chứa các cờ phép toán",
        "Chỉ chứa các cờ phép toán",
        "Chứa các cờ điều khiển",
        "Không chứa các cờ điều khiển"
      ],
      ans: "c", type: "dung", groups: [1],
      key: "thanh ghi trạng thái ... cờ",
      tip: "Thanh ghi trạng thái chứa cả cờ phép toán và cờ điều khiển."
    },
    {
      id: "3.29", n: 29,
      q: "Đối với cờ carry (CF), phát biểu nào sau đây là đúng:",
      opts: [
        "Được thiết lập khi phép toán có nhớ ra khỏi bit cao nhất",
        "Được thiết lập khi phép toán không nhớ ra khỏi bit cao nhất",
        "Không được thiết lập khi phép toán có nhớ ra khỏi bit cao nhất",
        "Đây là cờ báo tràn đối với số có dấu"
      ],
      ans: "a", type: "dung", groups: [1, 3],
      key: "cờ carry (CF)",
      tip: "CF = có nhớ ra khỏi bit cao nhất. CF báo tràn số KHÔNG dấu."
    },
    {
      id: "3.30", n: 30,
      q: "Đối với cờ carry (CF), phát biểu nào sau đây là sai:",
      opts: [
        "Được thiết lập khi phép toán có nhớ ra khỏi bit cao nhất",
        "Không được thiết lập khi phép toán không nhớ ra khỏi bit cao nhất",
        "Đây là cờ báo tràn đối với số không dấu",
        "Đây là cờ báo tràn đối với số có dấu"
      ],
      ans: "d", type: "sai", groups: [2, 3],
      key: "cờ carry (CF) ... số có dấu",
      wrong: "báo tràn đối với số có dấu",
      tip: "CF báo tràn số KHÔNG dấu (phương án c). Số có dấu dùng cờ OF."
    },
    {
      id: "3.31", n: 31,
      q: "Đối với cờ overflow (OF), phát biểu nào sau đây là đúng:",
      opts: [
        "Được thiết lập khi cộng hai số khác dấu cho kết quả âm",
        "Được thiết lập khi cộng hai số cùng dấu cho kết quả khác dấu",
        "Được thiết lập khi cộng hai số cùng dấu cho kết quả cùng dấu",
        "Đây là cờ báo tràn đối với số không dấu"
      ],
      ans: "b", type: "dung", groups: [1, 3],
      key: "cờ overflow (OF)",
      tip: "OF = cộng hai số CÙNG dấu ra kết quả KHÁC dấu. OF báo tràn số CÓ dấu."
    },
    {
      id: "3.32", n: 32,
      q: "Đối với cờ overflow (OF), phát biểu nào sau đây là sai:",
      opts: [
        "Không được thiết lập khi cộng hai số khác dấu cho kết quả âm",
        "Được thiết lập khi cộng hai số cùng dấu cho kết quả khác dấu",
        "Được thiết lập khi cộng hai số cùng dấu cho kết quả cùng dấu",
        "Đây là cờ báo tràn đối với số có dấu"
      ],
      ans: "c", type: "sai", groups: [2, 3],
      key: "cờ overflow (OF) ... cùng dấu cho kết quả cùng dấu",
      wrong: "cùng dấu cho kết quả CÙNG dấu",
      tip: "OF chỉ bật khi cùng dấu mà kết quả KHÁC dấu. 'Kết quả cùng dấu' là phát biểu sai."
    }
  ].map(function (x) {
    return Object.assign({ img: null, imgNote: "", review: false, note: "", wrong: "" }, x);
  })
};
