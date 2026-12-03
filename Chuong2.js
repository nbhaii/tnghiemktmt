/* =========================================================
   Chuong2.js - ÔN THEO TỪ KHÓA "Nhìn từ khóa là khoanh được" (Chương 2)
   Đặt cùng thư mục với index.html, gắn SAU thithu.js:
     <script src="Chuong2.js"></script>
   - Đáp án: chép theo file đáp án gốc (dap_an_KTMT.pdf).
   - Nội dung câu hỏi: đọc từ chuong2.json (chỉ đọc).
   ========================================================= */
(function () {
  "use strict";

  /* ================= DỮ LIỆU ================= */
  var KEY = {
    2: "dbdacdbbcdabcbcbddbbcdadbccdcdbcccabbcabcadabcdcdbcdababdca"
  };

  // Câu cần kiểm tra lại. alt = phương án theo kiến thức chuẩn (nếu khác đáp án gốc)
  var FLAGS = {
    "2.13": { note: "1110 0010 theo Dấu và độ lớn = -98, KHÔNG có phương án đúng. Đáp án gốc c (-30) chính là kết quả nếu đọc theo Mã bù 2 -> đề có thể ghi nhầm phương pháp." },
    "2.25": { note: "240 + 27 = 267 vượt 255 (tràn). Đáp án gốc lấy kết quả máy tính ra: 11." },
    "2.27": { note: "-159 vượt dải -128..127 (tràn). Đáp án gốc lấy kết quả máy tính ra: 97." },
    "2.28": { note: "154 vượt 127 (tràn). Đáp án gốc lấy kết quả máy tính ra: -102." },
    "2.31": { note: "Đề gốc ghi vế trái là X1 . X2 dù hỏi phép chia (lỗi đánh máy). Vẫn chọn b." },
    "2.49": { note: "ASCII chuẩn gốc là mã 7 bit; đề này coi 'bộ mã 8 bit' là đúng (ASCII mở rộng) và chọn d là câu sai." }
  };

  // Mỗi dòng: [từ khóa trong đề, dấu hiệu đáp án (bị che khi tự kiểm tra), [số câu]]
  var DATA = {
    2: {
      title: "Chương 2 - Biểu diễn dữ liệu và số học máy tính",
      keyword: [
        ["Dải số n bit KHÔNG dấu / CÓ dấu", "0 → 2^n−1 / −2^(n−1) → 2^(n−1)−1", [5, 6]],
        ["Sơ đồ: có 'C, A := A+M', xét Q0", "Nhân không dấu", [7]],
        ["Sơ đồ: xét Q0, Q−1", "Nhân có dấu (Booth)", [8]],
        ["Sơ đồ: 'Dịch trái', 'cùng dấu?'", "Chia có dấu", [18]],
        ["Phép cộng SAI khi (không dấu / có dấu)", "Không dấu: nhớ ra khỏi bit cao nhất. Có dấu: cả a và b", [21, 22]],
        ["Cộng không dấu - phát biểu đúng", "Không nhớ ra ngoài → tổng đúng", [24]],
        ["Dạng tổng quát số thực", "(-1)^S . M . R^E", [29]],
        ["Nhân / Chia số thực", "Dấu XOR (⊕); nhân: E cộng; chia: E trừ", [30, 31]],
        ["IEEE 754: có các dạng", "Single, Double-Extended, Double", [33]],
        ["Độ dài single / double / double-extended", "32 / 64 / 80 bit", [34, 35, 36]],
        ["Các trường S+E+M", "1+8+23 / 1+11+52 / 1+15+64", [37, 38, 39]],
        ["Công thức single / double / double-extended", "(-1)^S . 1,M . R^(E − 127 / 1023 / 16383)", [51, 52, 53]]
      ],
      wrong: [
        ["Cộng số có dấu - sai", "Lỗi: cùng dấu 'LUÔN đúng'. Bẫy: khác dấu 'luôn đúng' là câu đúng", [23]],
        ["IEEE 754 - sai", "Lỗi: cơ số 10 (phải là cơ số 2)", [32]],
        ["Unicode - sai", "Lỗi: 'CHỈ mã hoá được 256 ký tự'", [48]],
        ["ASCII để mã hoá ký tự - sai", "Lỗi: 'KHÔNG hỗ trợ điều khiển máy in'", [49]],
        ["Bộ mã ASCII - sai", "Lỗi: & % @ # 'thuộc phần mở rộng' (thật ra thuộc phần chuẩn)", [50]]
      ],
      pairs: [
        ["Không dấu / Có dấu (8 bit)", "0..255 / −128..127 (Dấu và độ lớn: −127..127)", [1, 2, 3, 4, 5, 6, 10]],
        ["Dấu và độ lớn / Mã bù 2 (số âm)", "D&ĐL: bit đầu 1 + |x|. Bù 2: đảo bit của |x| rồi +1", [9, 12, 13, 14]],
        ["Tràn không dấu / có dấu", "Không dấu: nhớ ra ngoài. Có dấu: hai số cùng dấu mà tổng khác dấu", [21, 22, 23, 24]],
        ["Ba sơ đồ", "Q0 = nhân không dấu; Q0,Q−1 = nhân có dấu; dịch TRÁI = chia", [7, 8, 18]],
        ["Nhân / Chia số thực", "Nhân: M1.M2, E1+E2. Chia: M1/M2, E1−E2. Dấu đều là XOR", [30, 31]],
        ["Double / Double-extended", "64 bit (11, 52) / 80 bit (15, 64)", [35, 36, 38, 39]],
        ["Số trừ trong số mũ", "single 127; double 1023; extended 16383", [51, 52, 53]],
        ["ASCII / Unicode", "ASCII 8 bit (theo đề); Unicode 16 bit, đa ngôn ngữ", [48, 49, 50]]
      ],
      calc: [
        ["Số này có biểu diễn được không? (8 bit)", "Kiểm tra dải trước: không dấu 0..255; có dấu −128..127", [1, 2, 3, 4, 10]],
        ["Đổi số sang Dấu-độ lớn / Bù 2", "Dương: đổi nhị phân. Âm D&ĐL: bật bit đầu. Âm bù 2: đảo bit rồi +1", [9, 11, 12]],
        ["Đọc dãy bit ra giá trị", "Bù 2: bit đầu có trọng số âm (8 bit: −128). D&ĐL: bit đầu chỉ là dấu", [13, 14, 16]],
        ["Cộng 8 bit", "Không dấu: > 255 thì −256. Có dấu: > 127 thì −256; < −128 thì +256", [20, 25, 26, 27, 28]],
        ["Bảng có cột Q−1 (nhân có dấu)", "M × Q (dòng đầu), đọc theo bù 2", [15]],
        ["Bảng có cột C (nhân không dấu)", "M × Q (dòng đầu), đọc không dấu", [19]],
        ["Bảng có 'Dịch trái' (chia)", "Số bị chia = A,Q đầu; số chia = M; dư = A cuối; khác dấu thì đổi dấu thương Q", [17]],
        ["Thập phân → IEEE 754 single", "Đổi nhị phân → 1,M × 2^e → E = 127 + e → ghép S|E|M → hex. Loại nhanh: số âm có bit đầu = 1", [40, 41, 42, 43, 54, 55]],
        ["IEEE 754 hex → thập phân", "Đổi nhị phân → S | 8 bit E | M; giá trị = (−1)^S × 1,M × 2^(E−127)", [44, 45, 46, 47]],
        ["Số thực → nhị phân", "Phần lẻ: 0,5 0,25 0,125 0,0625... Phân số k/2^n: viết k rồi lùi dấu phẩy n chữ số", [56, 57, 58, 59]]
      ]
    }
  };

  var GROUPS = [
    ["keyword", "1. Nhìn từ khóa → khoanh luôn"],
    ["wrong", "2. Đề hỏi SAI / KHÔNG PHẢI → từ khóa lỗi"],
    ["pairs", "3. Cặp đối lập / dễ nhầm"],
    ["calc", "4. Câu phải tính toán / suy luận"]
  ];

  /* ================= TRẠNG THÁI ================= */
  var STORE = "ktmt-ontap-v1";
  var state = { chapter: 2, hide: false, filter: "all", search: "", open: null, shown: {}, closed: {} };
  var marks = { star: {}, again: {} };
  var bank = {};   // "2.1" -> câu hỏi trong JSON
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
    // Gõ số câu (2.1 hoặc 2.15-c) thì so khớp chính xác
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
    return Promise.all([2].map(function (n) {
      return fetch("chuong" + n + ".json", { cache: "no-store" })
        .then(function (res) { if (!res.ok) throw new Error(); return res.json(); })
        .then(function (data) { data.questions.forEach(function (q) { bank[n + "." + q.id] = q; }); });
    })).catch(function () {
      loadError = "Không tải được chuong2.json. Hãy chạy qua Live Server hoặc bản trên Vercel, không mở file trực tiếp.";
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
    start.textContent = "📌 Ôn theo từ khóa (Chương 2)";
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
          '<input type="search" class="ot-search" placeholder="Tìm từ khóa, số câu (2.15-c)..." aria-label="Tìm kiếm">' +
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
