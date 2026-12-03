/* =========================================================
   Chuong1.js - ÔN THEO TỪ KHÓA "Nhìn từ khóa là khoanh được" (Chương 1)
   Đặt cùng thư mục với index.html, gắn SAU thithu.js:
     <script src="Chuong1.js"></script>
   - Đáp án: chép theo file đáp án gốc (dap_an_KTMT.pdf).
   - Nội dung câu hỏi: đọc từ chuong1.json (chỉ đọc).
   ========================================================= */
(function () {
  "use strict";

  /* ================= DỮ LIỆU ================= */
  var KEY = {
    1: "bcdbddbdbdcdddbacdabcbcadcdabcdcbdabcbacdb",
  };

  // Câu cần kiểm tra lại. alt = phương án theo kiến thức chuẩn (nếu khác đáp án gốc)
  var FLAGS = {
    "1.8": { alt: "c", note: "Đáp án gốc là d, nhưng theo kiến thức chuẩn hoạt động của máy tính là: Thực hiện chương trình, ngắt, vào/ra (c). Hỏi lại giảng viên. File chuong1.json hiện đang ghi C." },
    "1.41": { note: "File đáp án: khi hiển thị, ô đáp án câu 1.41 bị trống; chữ 'd' chỉ có trong lớp văn bản của PDF. Phương án d phù hợp kiến thức." },
    "1.42": { note: "File đáp án: khi hiển thị, ô số câu 1.42 bị trống (đáp án 'b' vẫn thấy). Phương án b phù hợp kiến thức." }
  };

  // Mỗi dòng: [từ khóa trong đề, dấu hiệu đáp án (bị che khi tự kiểm tra), [số câu]]
  var DATA = {
    1: {
      title: "Chương 1 - Giới thiệu chung",
      keyword: [
        ["Trình tự xử lý thông tin", "Nhận → Xử lý → Xuất", [1]],
        ["Chức năng cơ bản", "Lưu trữ, Xử lý, Trao đổi, Điều khiển", [2]],
        ["Thành phần cơ bản của máy tính", "Hệ thống nhớ, Bộ xử lý, Vào ra, Bus", [3]],
        ["Bộ xử lý gồm", "Khối điều khiển, ALU, Thanh ghi", [4]],
        ["Hệ thống nhớ", "Bộ nhớ trong + Bộ nhớ ngoài", [5]],
        ["Các loại bus", "Điều khiển, Dữ liệu, Địa chỉ", [7]],
        ["Các hoạt động của máy tính", "Đáp án gốc: Tính toán, Lưu trữ, vào/ra (xem ghi chú)", [8]],
        ["Các loại ngắt / NMI là", "Cứng, mềm, ngoại lệ / NMI = ngắt cứng không chắn được", [10, 11]],
        ["Đang chạy chương trình thì có ngắt", "Xong LỆNH hiện tại → phục vụ ngắt → quay lại", [12]],
        ["Von Newmann", "Cả a và c", [13]],
        ["ENIAC", "Máy tính đầu tiên", [14]],
        ["INTR / HOLD / HLDA là (phát biểu đúng)", "INTR cứng chắn được; HOLD ngoài xin nhường bus; HLDA CPU chấp nhận nhường bus", [16, 18, 19]],
        ["Mấy thế hệ / thế hệ dùng gì", "4 thế hệ; thế hệ 1 = đèn chân không", [20, 21]],
        ["Luật Moore", "18 tháng", [23]],
        ["Tín hiệu MEMR / MEMW là", "MEMR: đọc lệnh/dữ liệu từ ngăn nhớ; MEMW: ghi DỮ LIỆU ra ngăn nhớ", [24, 25]],
        ["Tín hiệu IOR / IOW là", "Đọc / Ghi DỮ LIỆU với TBNV", [26, 27]],
        ["Tín hiệu INTR / INTA là", "INTR: ngoài xin ngắt; INTA: CPU chấp nhận ngắt", [28, 29]],
        ["Tín hiệu HOLD / HLDA là", "HOLD: ngoài xin dùng bus; HLDA: CPU đồng ý nhường bus", [30, 31]],
        ["Phân loại truyền thống", "Bắt đầu bằng 'Bộ vi điều khiển' và có 'máy tính mini'", [41]],
        ["Phân loại hiện đại", "Để bàn, máy chủ, nhúng", [42]]
      ],
      wrong: [
        ["Vào/ra KHÔNG bao gồm đồng thời", "Chọn dòng mà cả 3 món đều không phải thiết bị vào/ra: ROM, RAM, Thanh ghi", [6]],
        ["Bộ đếm chương trình KHÔNG phải", "Lỗi: chứa LỆNH (PC chứa ĐỊA CHỈ lệnh)", [9]],
        ["Các tín hiệu điều khiển - sai", "Lỗi: MEMW là 'đọc' (W = ghi)", [15]],
        ["INTA - sai", "Lỗi: 'từ bên ngoài yêu cầu' (INTA do CPU phát ra)", [17]],
        ["Thế hệ máy tính - sai", "Lỗi: thế hệ BA dùng transistor", [22]],
        ["MEMR - sai", "Lỗi: 'ghi' (R = đọc)", [32]],
        ["MEMW - sai", "Lỗi: 'bên ngoài gửi đến CPU'. Bẫy: 'KHÔNG phải truy nhập cổng vào/ra' là câu đúng", [33]],
        ["IOR - sai", "Lỗi: 'truy nhập CPU'", [34]],
        ["IOW - sai", "Lỗi: 'bên ngoài xin ngắt'", [35]],
        ["INTR - sai", "Lỗi: 'do CPU phát ra'", [36]],
        ["INTA - sai", "Lỗi: 'ghi cổng vào/ra'", [37]],
        ["NMI - sai", "Lỗi: 'chắn được'", [38]],
        ["HOLD - sai", "Lỗi: 'do CPU phát ra'", [39]],
        ["HLDA - sai", "Lỗi: 'bên ngoài gửi đến CPU xin ngắt'", [40]]
      ],
      pairs: [
        ["R / W và MEM / IO", "R = đọc, W = ghi; MEM = bộ nhớ, IO = cổng vào/ra", [24, 25, 26, 27, 32, 33, 34, 35]],
        ["MEMR / MEMW", "Đọc: 'lệnh/dữ liệu'; Ghi: chỉ 'dữ liệu'", [24, 25]],
        ["Chiều tín hiệu", "Ngoài → CPU: INTR, NMI, HOLD. CPU → ngoài: INTA, HLDA, MEMR, MEMW, IOR, IOW", [28, 29, 30, 31, 36, 39]],
        ["INTR / NMI", "Cùng là ngắt cứng; INTR chắn được, NMI không chắn được", [11, 16, 36, 38]],
        ["INTA / HLDA", "A = trả lời chấp nhận: INTA cho ngắt, HLDA cho nhường bus", [17, 19, 29, 31, 37, 40]],
        ["INTR / HOLD", "INTR xin NGẮT; HOLD xin BUS", [28, 30]],
        ["Chức năng / Thành phần / Hoạt động", "Chức năng: động từ. Thành phần: bộ phận. Hoạt động: xem ghi chú 1.8", [2, 3, 8]],
        ["Thế hệ: đúng hay sai", "'Thế hệ 3 dùng transistor' luôn là phát biểu SAI", [21, 22]],
        ["Truyền thống / Hiện đại", "Truyền thống: 5 loại; Hiện đại: 3 loại", [41, 42]]
      ],
      calc: []
    }
  };

  var GROUPS = [
    ["keyword", "1. Nhìn từ khóa → khoanh luôn"],
    ["wrong", "2. Đề hỏi SAI / KHÔNG PHẢI → từ khóa lỗi"],
    ["pairs", "3. Cặp đối lập / dễ nhầm"],
    ["calc", "4. Câu phải tính toán / suy luận"]
  ];

  /* ================= TRẠNG THÁI ================= */
  var STORE = "ktmt-ontap-c1-v1";
  var state = { chapter: 1, hide: false, filter: "all", search: "", open: null, shown: {}, closed: {} };
  var marks = { star: {}, again: {} };
  var bank = {};   // "1.1" -> câu hỏi trong JSON
  var loadError = "";
  var root, body;

  try {
    var saved = JSON.parse(localStorage.getItem(STORE));
    if (saved && saved.star && saved.again) marks = saved;
  } catch (e) { /* không lưu được thì vẫn học bình thường */ }

  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(marks)); } catch (e) { /* bỏ qua */ }
  }

  /* ================= TIỆN ÍCH ================= */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(s) {
    return esc(s).replace(/\^\{([^{}]*)\}/g, "<sup>$1</sup>").replace(/_\{([^{}]*)\}/g, "<sub>$1</sub>");
  }
  function plain(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
  }
  function answerOf(label) {
    var p = label.split(".");
    return KEY[p[0]].charAt(p[1] - 1);
  }

  function matches(row, n) {
    var label = state.chapter + "." + n;
    if (state.filter !== "all" && !marks[state.filter][label]) return false;
    var term = plain(state.search.trim());
    if (!term) return true;
    // Gõ số câu (1.1 hoặc 1.18-d) thì so khớp chính xác
    var num = term.match(/^(\d\.\d+)(?:\s*-\s*([a-d]))?$/);
    if (num) return label === num[1] && (!num[2] || answerOf(label) === num[2]);
    var q = bank[label];
    var text = row[0] + " " + row[1];
    if (q) text += " " + q.question + " " + Object.keys(q.answers).map(function (k) { return q.answers[k]; }).join(" ");
    return plain(text).indexOf(term) !== -1;
  }

  /* ================= GIAO DIỆN ================= */
  function chip(group, i, n) {
    var label = state.chapter + "." + n;
    var id = group + ":" + i + ":" + label;
    var hidden = state.hide && !state.shown[label];
    var cls = "ot-chip" + (FLAGS[label] ? " ot-flag" : "") + (state.open === id ? " ot-on" : "");
    return '<button type="button" class="' + cls + '" data-ot="open" data-id="' + id + '">' +
      label + "-<b>" + (hidden ? "?" : answerOf(label)) + "</b>" +
      (FLAGS[label] ? " ⚠" : "") + (marks.star[label] ? " ⭐" : "") + (marks.again[label] ? " 🔁" : "") +
      "</button>";
  }

  function card(label) {
    var q = bank[label];
    var flag = FLAGS[label];
    var reveal = !state.hide || state.shown[label];
    var right = answerOf(label);
    var html = '<div class="ot-card"><p><b>Câu ' + label + ".</b> " +
      (q ? fmt(q.question) : esc(loadError || "Đang tải câu hỏi...")) + "</p>";
    if (q && q.image) html += '<img src="' + esc(q.image) + '" alt="Hình câu ' + label + '">';
    if (q) {
      html += ["A", "B", "C", "D"].map(function (K) {
        var k = K.toLowerCase();
        var cls = !reveal ? "" : k === right ? (flag && flag.alt ? "ot-warn" : "ot-right") : (flag && flag.alt === k ? "ot-warn" : "");
        var tag = reveal && flag && flag.alt ? (k === right ? " (đáp án gốc)" : k === flag.alt ? " (kiến thức chuẩn)" : "") : "";
        return '<div class="ot-opt ' + cls + '"><b>' + k + ".</b> " + fmt(q.answers[K]) + tag + "</div>";
      }).join("");
    }
    if (reveal && flag) html += '<p class="ot-note"><b>Cần kiểm tra:</b> ' + esc(flag.note) + "</p>";
    var btn = function (act, text) {
      return '<button type="button" class="btn" data-ot="' + act + '" data-label="' + label + '">' + text + "</button>";
    };
    return html + '<div class="ot-actions">' +
      (state.hide ? btn("reveal", reveal ? "Ẩn đáp án" : "Hiện đáp án") : "") +
      btn("star", marks.star[label] ? "⭐ Bỏ quan trọng" : "☆ Quan trọng") +
      btn("again", marks.again[label] ? "🔁 Đã nhớ" : "🔁 Cần ôn lại") +
      "</div></div>";
  }

  function renderBody() {
    var chapter = DATA[state.chapter];
    var total = 0;
    var html = GROUPS.map(function (g) {
      var rows = chapter[g[0]].map(function (row, i) {
        var nums = row[2].filter(function (n) { return matches(row, n); });
        if (!nums.length) return "";
        total++;
        var covered = state.hide && !row[2].every(function (n) { return state.shown[state.chapter + "." + n]; });
        var open = "";
        nums.forEach(function (n) {
          var label = state.chapter + "." + n;
          if (state.open === g[0] + ":" + i + ":" + label) open = card(label);
        });
        return '<div class="ot-row"><div class="ot-key">' + esc(row[0]) + "</div>" +
          '<div class="ot-cue' + (covered ? " ot-covered" : "") + '">' + esc(row[1]) + "</div>" +
          '<div class="ot-chips">' + nums.map(function (n) { return chip(g[0], i, n); }).join("") + "</div>" +
          open + "</div>";
      }).join("");
      if (!rows) {
        if (chapter[g[0]].length || state.search || state.filter !== "all") return "";
        rows = '<p class="ot-row">Chương này không có câu nào phải tính toán.</p>';
        total++;
      }
      var key = state.chapter + g[0];
      var isOpen = state.search || state.filter !== "all" || !state.closed[key];
      return '<section class="card ot-group ot-' + g[0] + '">' +
        '<button type="button" class="ot-head" data-ot="toggle" data-key="' + key + '" aria-expanded="' + !!isOpen + '">' +
        (isOpen ? "▾ " : "▸ ") + g[1] + "</button>" + (isOpen ? rows : "") + "</section>";
    }).join("");
    body.innerHTML = (loadError ? '<p class="notice">' + esc(loadError) + "</p>" : "") +
      (total ? html : '<p class="notice">Không có mục nào phù hợp.</p>');
  }

  function renderBar() {
    Array.prototype.forEach.call(root.querySelectorAll("[data-ot='chapter']"), function (b) {
      b.classList.toggle("btn-primary", Number(b.getAttribute("data-n")) === state.chapter);
    });
    Array.prototype.forEach.call(root.querySelectorAll("[data-ot='filter']"), function (b) {
      b.classList.toggle("btn-primary", b.getAttribute("data-f") === state.filter);
    });
    root.querySelector("[data-ot='hide']").textContent = state.hide ? "👁 Hiện tất cả đáp án" : "🙈 Ẩn đáp án";
    root.querySelector(".ot-title").textContent = DATA[state.chapter].title;
  }

  function render() { renderBar(); renderBody(); }

  /* ================= SỰ KIỆN ================= */
  function onClick(e) {
    var el = e.target.closest("[data-ot]");
    if (!el) return;
    var act = el.getAttribute("data-ot");
    var label = el.getAttribute("data-label");
    if (act === "close") { root.classList.add("hidden"); document.body.style.overflow = ""; return; }
    if (act === "chapter") { state.chapter = Number(el.getAttribute("data-n")); state.open = null; root.scrollTop = 0; }
    else if (act === "filter") state.filter = el.getAttribute("data-f");
    else if (act === "hide") { state.hide = !state.hide; state.shown = {}; }
    else if (act === "open") { var id = el.getAttribute("data-id"); state.open = state.open === id ? null : id; }
    else if (act === "reveal") state.shown[label] = !state.shown[label];
    else if (act === "toggle") { var k = el.getAttribute("data-key"); state.closed[k] = !state.closed[k]; }
    else if (act === "star" || act === "again") {
      if (marks[act][label]) delete marks[act][label]; else marks[act][label] = 1;
      save();
    }
    render();
  }

  function loadBank() {
    loadError = "";
    return Promise.all([1].map(function (n) {
      return fetch("chuong" + n + ".json", { cache: "no-store" })
        .then(function (res) { if (!res.ok) throw new Error(); return res.json(); })
        .then(function (data) { data.questions.forEach(function (q) { bank[n + "." + q.id] = q; }); });
    })).catch(function () {
      loadError = "Không tải được chuong1.json. Hãy chạy qua Live Server hoặc bản trên Vercel, không mở file trực tiếp.";
    }).then(renderBody);
  }

  // Độ ưu tiên bằng 0 (:where) nên style.css của bạn ghi đè được
  var CSS = [
    "[data-ot][hidden],.ot-root[hidden]{display:none!important}",
    ":where(.ot-root){position:fixed;inset:0;z-index:60;overflow:auto;background:var(--paper,#f1f4f2)}",
    ":where(.ot-bar){position:sticky;top:0;z-index:2;background:var(--card,#fff);border-bottom:1px solid var(--line,#d9e1de);padding:10px 16px}",
    ":where(.ot-line){display:flex;flex-wrap:wrap;gap:8px;align-items:center;max-width:900px;margin:0 auto 6px}",
    ":where(.ot-title){flex:1;margin:0;font-size:17px}",
    ":where(.ot-search){flex:1;min-width:180px;font:inherit;padding:9px 12px;border:1px solid var(--line,#d9e1de);border-radius:8px}",
    ":where(.ot-body){max-width:900px;margin:0 auto;padding:16px;display:flex;flex-direction:column;gap:14px}",
    ":where(.ot-head){width:100%;text-align:left;border:0;background:none;font:inherit;font-weight:700;cursor:pointer;color:inherit;padding:0}",
    ":where(.ot-row){border-top:1px solid var(--line,#d9e1de);padding:10px 0;margin-top:10px}",
    ":where(.ot-key){font-weight:700;color:var(--teal,#0f5c63)}",
    ":where(.ot-wrong .ot-key){color:var(--bad,#c8302f)}",
    ":where(.ot-covered){filter:blur(6px);user-select:none}",
    ":where(.ot-chips,.ot-actions){display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}",
    ":where(.ot-chip){font:inherit;font-size:13px;padding:4px 10px;border-radius:999px;border:1px solid var(--ok,#1f8a4c);background:var(--ok-bg,#e3f5ea);color:inherit;cursor:pointer}",
    ":where(.ot-wrong .ot-chip){border-color:var(--bad,#c8302f);background:var(--bad-bg,#fbe9e8)}",
    ".ot-chip.ot-flag{border-color:var(--warn,#b97a00);background:var(--warn-bg,#fff4d6)}",
    ".ot-chip.ot-on{outline:3px solid var(--teal,#0f5c63)}",
    ":where(.ot-card){margin-top:8px;padding:12px;border:1px solid var(--line,#d9e1de);border-radius:10px;background:#fafcfb}",
    ":where(.ot-card p){margin:0 0 8px;white-space:pre-line}",
    ":where(.ot-card img){max-width:100%;background:#fff}",
    ":where(.ot-opt){padding:6px 10px;border-radius:8px}",
    ":where(.ot-right){background:var(--ok-bg,#e3f5ea)}",
    ":where(.ot-warn,.ot-note){background:var(--warn-bg,#fff4d6)}",
    ":where(.ot-note){padding:8px 10px;border-radius:8px}"
  ].join("\n");

  function init() {
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var start = document.createElement("button");
    start.type = "button";
    start.className = "btn btn-primary";
    start.setAttribute("data-ot", "start");
    start.textContent = "📌 Ôn theo từ khóa (Chương 1)";
    start.style.marginBottom = "16px";
    var home = document.querySelector("#home-view .container") || document.querySelector("main") || document.body;
    home.insertBefore(start, home.firstChild);

    var filter = function (f, text) {
      return '<button type="button" class="btn" data-ot="filter" data-f="' + f + '">' + text + "</button>";
    };
    root = document.createElement("div");
    root.className = "ot-root hidden";
    root.innerHTML =
      '<div class="ot-bar">' +
        '<div class="ot-line"><h2 class="ot-title"></h2><button type="button" class="btn" data-ot="close">Đóng</button></div>' +
        '<div class="ot-line">' +
          '<input type="search" class="ot-search" placeholder="Tìm từ khóa, số câu (1.18-d)..." aria-label="Tìm kiếm">' +
        "</div>" +
        '<div class="ot-line">' + filter("all", "Tất cả") + filter("star", "⭐ Quan trọng") + filter("again", "🔁 Cần ôn") +
          '<button type="button" class="btn" data-ot="hide"></button></div>' +
      "</div>" +
      '<div class="ot-body"></div>';
    document.body.appendChild(root);
    body = root.querySelector(".ot-body");

    root.addEventListener("click", onClick);
    root.querySelector(".ot-search").addEventListener("input", function (e) {
      state.search = e.target.value;
      renderBody();
    });
    start.addEventListener("click", function () {
      root.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      render();
      if (!Object.keys(bank).length || loadError) loadBank();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
