const LS = "ktmt-state-v1";
const saved = JSON.parse(localStorage.getItem(LS) || '{"star":{},"rev":{}}');
const state = { ch: saved.ch || 1, hide: false, filter: "all", q: "" };
const $ = s => document.querySelector(s);
const save = () => { try { localStorage.setItem(LS, JSON.stringify({ star: saved.star, rev: saved.rev, ch: state.ch })); } catch (e) {} };
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = s => s.toLowerCase();

function hl(text) {
  const t = esc(text);
  if (!state.q) return t;
  const re = new RegExp("(" + state.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
  return t.replace(re, "<mark>$1</mark>");
}

function renderNav() {
  $("#sidebar").innerHTML = CHAPTERS.map(c => {
    const n = c.groups.reduce((a, g) => a + g.items.length, 0);
    return `<button data-ch="${c.id}" class="${c.id === state.ch ? "on" : ""}">${esc(c.title)}<small>${n ? n + " mục" : "chưa có dữ liệu"}</small></button>`;
  }).join("");
}

function matches(it, key) {
  if (state.filter === "star" && !saved.star[key]) return false;
  if (state.filter === "review" && !saved.rev[key]) return false;
  if (!state.q) return true;
  const hay = norm([it.kw, it.note || "", it.check || "", ...it.refs.map(r => r.join(" "))].join(" "));
  return hay.includes(norm(state.q));
}

function render() {
  const ch = CHAPTERS.find(c => c.id === state.ch);
  $("#chTitle").textContent = ch.title;
  $("#content").classList.toggle("hide-mode", state.hide);
  const labels = { keyword: "", wrong: "", pair: "", calc: "" };
  let html = "", total = 0;
  ch.groups.forEach((g, gi) => {
    const rows = g.items.map((it, ii) => ({ it, key: `${ch.id}-${gi}-${ii}` })).filter(r => matches(r.it, r.key));
    if (!rows.length && (state.q || state.filter !== "all")) return;
    total += rows.length;
    html += `<details class="group g-${g.type}" open><summary><span>${esc(g.title)}</span><span>${rows.length}</span></summary>`;
    html += rows.length ? rows.map(({ it, key }) => `
      <div class="item">
        <div class="kw">${hl(it.kw)}</div>
        <div class="flags">
          <button class="star ${saved.star[key] ? "on" : ""}" data-flag="star" data-key="${key}" aria-label="Đánh dấu quan trọng" title="Quan trọng">★</button>
          <button class="rev ${saved.rev[key] ? "on" : ""}" data-flag="rev" data-key="${key}" aria-label="Đánh dấu cần ôn lại" title="Cần ôn lại">⚑</button>
        </div>
        ${it.note ? `<div class="note">${hl(it.note)}</div>` : ""}
        <div class="refs">${it.refs.map(r => `<span class="chip">${hl(r[0])} → <b>${hl(r[1])}</b></span>`).join("")}</div>
        ${it.check ? `<div class="check">⚠ ${hl(it.check)}</div>` : ""}
      </div>`).join("") : `<div class="empty">Chưa có câu nào trong nhóm này.</div>`;
    html += `</details>`;
  });
  if (!ch.groups.length) html = `<div class="empty">Chương này chưa có dữ liệu. Thêm vào <code>data.js</code> theo mẫu Chương 1.</div>`;
  else if (!total && (state.q || state.filter !== "all")) html = `<div class="empty">Không tìm thấy kết quả phù hợp.</div>`;
  $("#content").innerHTML = html;
  renderNav();
}

$("#sidebar").addEventListener("click", e => {
  const b = e.target.closest("[data-ch]"); if (!b) return;
  state.ch = +b.dataset.ch; save(); render(); $("#sidebar").classList.remove("open"); window.scrollTo(0, 0);
});
$("#menuBtn").onclick = () => $("#sidebar").classList.toggle("open");
$("#search").oninput = e => { state.q = e.target.value.trim(); render(); };
$("#modeBtn").onclick = e => {
  state.hide = !state.hide;
  e.target.classList.toggle("active", state.hide);
  e.target.textContent = "Chế độ tự kiểm tra: " + (state.hide ? "bật (bấm vào đáp án mờ để xem)" : "tắt");
  render();
};
document.querySelectorAll(".seg button").forEach(b => b.onclick = () => {
  document.querySelectorAll(".seg button").forEach(x => x.classList.remove("on"));
  b.classList.add("on"); state.filter = b.dataset.filter; render();
});
$("#expandBtn").onclick = () => document.querySelectorAll("details.group").forEach(d => d.open = true);
$("#collapseBtn").onclick = () => document.querySelectorAll("details.group").forEach(d => d.open = false);
$("#content").addEventListener("click", e => {
  const f = e.target.closest("[data-flag]");
  if (f) { const m = saved[f.dataset.flag]; const k = f.dataset.key; m[k] = !m[k]; save(); render(); return; }
  const ans = e.target.closest(".chip b");
  if (ans && state.hide) ans.classList.toggle("show");
});
render();
