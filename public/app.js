/* =========================================================
   吵架翻译官 V1.0.1 · 前端主程序（单文件防丢包 + 智能加载 + 一键案例版）
   ========================================================= */

// ---------------- 内置人设与依恋维度配置（单文件合并，杜绝跨境弱网分包漏加载） ----------------
const PERSONA_CATS = ["日常必备", "恋爱升温", "吵架和好", "个性趣味", "场景", "特色"];
const PERSONAS = [
  { id: "gqs", name: "高情商", emoji: "🧠", cat: "日常必备", desc: "会说话，让人听着舒服" },
  { id: "ymyg", name: "幽默有梗", emoji: "😄", cat: "日常必备", desc: "接得住话、抛得出梗" },
  { id: "qxjz", name: "情绪价值", emoji: "💖", cat: "日常必备", desc: "共情到位，夸到点子上" },
  { id: "zczq", name: "真诚直球", emoji: "🎯", cat: "日常必备", desc: "不绕弯子，坦诚表达" },
  { id: "cwkp", name: "沉稳靠谱", emoji: "🪨", cat: "日常必备", desc: "让人有安全感" },
  { id: "amlc", name: "暧昧拉扯", emoji: "🌙", cat: "恋爱升温", desc: "若即若离，留有余地（不搞操控）" },
  { id: "lmqh", name: "浪漫情话", emoji: "🌹", cat: "恋爱升温", desc: "自然不油腻的甜" },
  { id: "cn", name: "宠溺", emoji: "🧸", cat: "恋爱升温", desc: "温柔包容，被偏爱的感觉" },
  { id: "nxtt", name: "暖心体贴", emoji: "☕", cat: "恋爱升温", desc: "注意细节，会关心人" },
  { id: "xdjj", name: "心动狙击", emoji: "💘", cat: "恋爱升温", desc: "一句话戳中TA" },
  { id: "rcbbw", name: "认错不卑微", emoji: "🙇", cat: "吵架和好", desc: "道歉真诚，又不失自尊" },
  { id: "ljjw", name: "冷静降温", emoji: "🧊", cat: "吵架和好", desc: "先稳住情绪，再谈问题" },
  { id: "sjpb", name: "撒娇破冰", emoji: "🥺", cat: "吵架和好", desc: "轻松打破冷战" },
  { id: "jdl", name: "讲道理不伤人", emoji: "🤝", cat: "吵架和好", desc: "把话说清，但不攻击" },
  { id: "dsaj", name: "毒舌傲娇", emoji: "😼", cat: "个性趣味", desc: "嘴硬心软" },
  { id: "wysy", name: "文艺诗意", emoji: "📖", cat: "个性趣味", desc: "有文采，有画面感" },
  { id: "yqmm", name: "元气满满", emoji: "🌈", cat: "个性趣味", desc: "活泼开朗，充满能量" },
  { id: "gl", name: "高冷", emoji: "❄️", cat: "个性趣味", desc: "话少但有分量" },
  { id: "xqpb", name: "相亲破冰", emoji: "🍵", cat: "场景", desc: "第一次聊天不尴尬" },
  { id: "ydl", name: "异地恋", emoji: "✈️", cat: "场景", desc: "隔着屏幕也有亲密感" },
  { id: "xyla", name: "校园恋爱", emoji: "🎒", cat: "场景", desc: "学生党的语境" },
  { id: "db", name: "东北话", emoji: "🥟", cat: "特色", desc: "唠嗑式幽默，亲切直爽" },
  { id: "cy", name: "川渝话", emoji: "🌶️", cat: "特色", desc: "巴适又耿直" },
  { id: "yy", name: "粤语腔", emoji: "🏮", cat: "特色", desc: "港风温柔" },
  { id: "tw", name: "台湾腔", emoji: "🍹", cat: "特色", desc: "软萌温柔" },
  { id: "mbti", name: "MBTI风格", emoji: "🔠", cat: "特色", desc: "按人格类型说话", extra: "mbti" },
  { id: "xz", name: "星座风格", emoji: "⭐", cat: "特色", desc: "按星座性格说话", extra: "xz" },
];
const MBTI_LIST = ["INTJ","INTP","ENTJ","ENTP","INFJ","INFP","ENFJ","ENFP","ISTJ","ISFJ","ESTJ","ESFJ","ISTP","ISFP","ESTP","ESFP"];
const XZ_LIST = ["白羊座","金牛座","双子座","巨蟹座","狮子座","处女座","天秤座","天蝎座","射手座","摩羯座","水瓶座","双鱼座"];
const TARGET_OPTIONS = {
  personality: { label: "TA的性格", items: ["慢热", "外向话多", "高冷", "敏感细腻", "直来直去", "嘴硬心软", "讨好型", "理性派"] },
  attachment: { label: "依恋类型（不确定可不选）", items: ["安全型", "焦虑型", "回避型"] },
  stage: { label: "关系阶段", items: ["刚认识", "暧昧期", "热恋期", "稳定期", "冷战中", "分手边缘"] },
  mood: { label: "TA现在的情绪", items: ["开心", "平常", "生气", "委屈", "失望", "冷淡", "试探"] },
};
const FEELINGS = ["委屈", "生气", "后悔", "失望", "迷茫", "害怕失去TA"];
const STAGES = ["暧昧期", "热恋期", "稳定期", "冷战中", "分手边缘"];

// ---------------- 基础工具 & 云端状态 ----------------
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const S = {
  get(k, d = null) { try { const v = localStorage.getItem("cjf_" + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { localStorage.setItem("cjf_" + k, JSON.stringify(v)); },
  del(k) { localStorage.removeItem("cjf_" + k); },
};

const FREE_PER_DAY = 2;
let SERVER = {
  v: "",
  mode: "mock",
  lan: "",
  user: null,
  quota: { free_total: FREE_PER_DAY, bonus: 0, used: 0, left: FREE_PER_DAY, is_vip: false, is_coach: false },
  buy_url: "",
  contact_wechat: "",
};

function fmtTime(t) {
  if (!t) return "—";
  const d = new Date(t < 1e11 ? t * 1000 : t);
  return `${d.getMonth() + 1}月${d.getDate()}日 ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function isVip() { return !!(SERVER.quota?.is_vip || SERVER.user?.is_vip); }
function isCoachUnlocked() { return !!(SERVER.quota?.is_coach || SERVER.user?.is_coach); }
function quotaLeft() {
  if (isVip()) return Infinity;
  return Number(SERVER.quota?.left ?? FREE_PER_DAY);
}
function quotaBadgeText() {
  if (isCoachUnlocked()) return "👑 陪跑尊享会员 · 全站不限次";
  if (isVip()) return "👑 会员有效期内 · 不限次";
  const q = SERVER.quota || {};
  const tot = (q.free_total || FREE_PER_DAY) + (q.bonus || 0);
  return `今日免费 ${q.left ?? FREE_PER_DAY}/${tot} 次${q.bonus ? "" : "（分享卡可+1次）"}`;
}

async function api(path, body) {
  const headers = {};
  const tk = S.get("token", "");
  if (tk) headers["Authorization"] = "Bearer " + tk;
  let opt;
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    opt = { method: "POST", headers, body: JSON.stringify(body) };
  } else {
    opt = { method: "GET", headers };
  }
  const r = await fetch(path, opt);
  const j = await r.json().catch(() => ({}));
  if (r.status === 402 || j.mode === "paywall") {
    if (j.quota) SERVER.quota = j.quota;
    const err = new Error(j.error || "今日免费额度已用完");
    err.isPaywall = true;
    err.reason = j.reason || "limit";
    throw err;
  }
  if (!r.ok) {
    const err = new Error(j.error || "请求失败，请稍后再试");
    err.needLogin = !!j.need_login;
    throw err;
  }
  if (j.quota) SERVER.quota = j.quota;
  return j;
}

function track(name, data = {}) {
  api("/api/event", { name, data }).catch(() => {});
}

async function refreshStatus() {
  try {
    const st = await api("/api/status");
    SERVER = { ...SERVER, ...st };
  } catch { /* 离线按本地状态 */ }
}

function localDataBundle() {
  return {
    profile: S.get("profile", null),
    history: S.get("history", []),
    coaches: S.get("coaches", []),
    duo_owned: S.get("duo_owned", []),
  };
}

function applyCloudData(data) {
  if (!data) return;
  if (data.profile && Object.keys(data.profile).length) S.set("profile", data.profile);
  if (Array.isArray(data.history)) S.set("history", data.history);
  if (Array.isArray(data.coaches)) S.set("coaches", data.coaches);
  if (Array.isArray(data.duo_owned)) S.set("duo_owned", data.duo_owned);
}

function cloudPush() {
  if (!SERVER.user || !S.get("token")) return;
  clearTimeout(cloudPush._t);
  cloudPush._t = setTimeout(() => {
    api("/api/sync", { data: localDataBundle() }).catch(() => {});
  }, 400);
}

function toast(msg, ms = 2000) {
  const t = $("#toast"); t.textContent = msg; t.classList.remove("hidden");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.add("hidden"), ms);
}
function openModal(html, { center = false, closable = true } = {}) {
  const m = $("#modal");
  m.className = center ? "centered" : "";
  m.innerHTML = `<div class="sheet ${center ? "center" : ""}">${html}</div>`;
  m.onclick = (e) => { if (closable && e.target === m) closeModal(); };
}
function closeModal() { $("#modal").className = "hidden"; $("#modal").innerHTML = ""; }
function copyText(t) {
  const done = () => toast("已复制，去粘贴吧 ✨");
  if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(t).then(done).catch(fallback); } else fallback();
  function fallback() {
    const ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch { toast("复制失败，请长按手动复制"); }
    ta.remove();
  }
}

// 通用：标签选择
function chipsHtml(g, items, selected = [], multi = false) {
  return `<div class="chips" data-multi="${multi ? 1 : 0}">${items.map((v) => `<span class="chip ${selected.includes(v) ? "on" : ""}" data-g="${g}" data-v="${esc(v)}">${esc(v)}</span>`).join("")}</div>`;
}
const getChips = (g) => $$(`.chip[data-g="${g}"].on`).map((c) => c.dataset.v);

document.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip[data-g]");
  if (chip) {
    const multi = chip.parentElement.dataset.multi === "1";
    if (!multi) chip.parentElement.querySelectorAll(".chip").forEach((c) => c !== chip && c.classList.remove("on"));
    chip.classList.toggle("on");
  }
  const cp = e.target.closest("[data-copy]");
  if (cp) { copyText(cp.dataset.copy); track("copy_reply"); }
  const rw = e.target.closest("[data-rewrite]");
  if (rw) { openRewriteModal(rw.dataset.rewrite, rw.dataset.scene || "恋爱沟通"); }
});

const head = (title, sub = "") => `<div class="page-head"><div class="back" onclick="history.length>1?history.back():location.hash='#/'">‹</div><h2>${title}${sub ? `<small>${sub}</small>` : ""}</h2></div>`;
const loadingHtml = (t = "AI 正在结合你的具体背景推演…") => `<div class="loading"><div class="heart">💗</div><p>${t}</p></div>`;
const privacyTip = `<div class="privacy-tip">🔒 <span>手机号、微信号等隐私会自动打码；内容绝不用于训练 AI，可随时一键彻底删除。</span></div>`;

// ---------------- 云端账号：注册 / 登录 ----------------
function openAuthModal(afterSuccess = null, tipText = "") {
  let mode = "register";
  const draw = () => {
    openModal(`<h3>${mode === "register" ? "🔐 10 秒创建云端账号" : "🔐 登录云端账号"}</h3>
      <p class="muted">${esc(tipText || "绑定手机号账号后，你的关系档案、陪跑进度与已购会员将自动云端加密同步，换手机或清缓存绝不丢失。")}</p>
      <div class="tabs" style="margin-top:10px">
        <span class="t ${mode === "register" ? "on" : ""}" id="au_tab_reg">新用户注册</span>
        <span class="t ${mode === "login" ? "on" : ""}" id="au_tab_log">已有账号登录</span>
      </div>
      <label class="lbl" style="margin-top:8px">手机号</label>
      <input type="text" id="au_phone" maxlength="11" placeholder="输入 11 位手机号（仅用于登录找回）" />
      <label class="lbl">设置登录密码<em>至少 6 位</em></label>
      <input type="password" id="au_pwd" maxlength="32" placeholder="请输入 6 位以上密码" />
      ${mode === "register" ? `<label class="lbl">你的昵称<em>选填</em></label><input type="text" id="au_nick" maxlength="12" placeholder="例如：小满" />` : ""}
      <button class="btn" id="au_submit">${mode === "register" ? "立即注册并同步本机记录" : "登录并同步云端数据"}</button>
      <button class="btn ghost" onclick="closeModal()">暂不登录</button>`);

    $("#au_tab_reg").onclick = () => { mode = "register"; draw(); };
    $("#au_tab_log").onclick = () => { mode = "login"; draw(); };
    $("#au_submit").onclick = async () => {
      const phone = $("#au_phone").value.trim();
      const password = $("#au_pwd").value;
      const nickname = $("#au_nick")?.value.trim() || "";
      const btn = $("#au_submit");
      btn.disabled = true;
      try {
        const path = mode === "register" ? "/api/auth/register" : "/api/auth/login";
        const res = await api(path, { phone, password, nickname, sync_data: localDataBundle() });
        S.set("token", res.token);
        SERVER.user = res.user;
        if (res.quota) SERVER.quota = res.quota;
        applyCloudData(res.data);
        closeModal();
        toast(mode === "register" ? "注册成功，本机记录已同步云端 ☁️" : "欢迎回来，云端数据已同步 ☁️");
        if (typeof afterSuccess === "function") afterSuccess();
        else router();
      } catch (e) {
        toast(e.message);
        btn.disabled = false;
      }
    };
  };
  draw();
}

async function doLogout() {
  try { await api("/api/auth/logout", {}); } catch {}
  S.del("token");
  SERVER.user = null;
  await refreshStatus();
  toast("已退出登录");
  router();
}

// ---------------- 关系档案 & 非套模板高亮 ----------------
function profileText() {
  const p = S.get("profile");
  if (!p || p.enabled === false) return "";
  const parts = [];
  if (p.name) parts.push(`称呼：${p.name}`);
  if (p.personality?.length) parts.push(`性格：${p.personality.join("、")}`);
  if (p.attachment) parts.push(`依恋类型：${p.attachment}`);
  if (p.stage) parts.push(`关系阶段：${p.stage}`);
  if (p.likes) parts.push(`TA喜欢：${p.likes}`);
  if (p.mines) parts.push(`TA的雷区：${p.mines}`);
  if (p.notes) parts.push(`过往矛盾/备注：${p.notes}`);
  return parts.join("\n");
}

function localProfileTags() {
  const p = S.get("profile");
  if (!p || p.enabled === false) return [];
  const tags = [];
  if (p.attachment) tags.push(`依恋：${p.attachment}`);
  if (p.personality?.length) tags.push(`性格：${p.personality.slice(0, 2).join("/")}`);
  if (p.stage) tags.push(`阶段：${p.stage}`);
  if (p.mines) tags.push(`雷区：${p.mines.slice(0, 12)}`);
  return tags.slice(0, 3);
}

function traitsHtml(usedTraits) {
  const list = (Array.isArray(usedTraits) && usedTraits.length ? usedTraits : localProfileTags()).filter(Boolean);
  if (!list.length) {
    return `<div class="privacy-tip">🎯 <span>提示：填写<a href="#/profile" style="color:var(--pri);font-weight:600">「关系档案」</a>后，每次分析都会针对 TA 的依恋类型与雷区专门定制，拒绝通用话术。</span></div>`;
  }
  return `<div class="trait-bar">🎯 <b>专属档案定制（非千篇一律通用模板）</b><br/>本次推演已深度结合：${list.map((t) => `<span class="trait-tag">${esc(t)}</span>`).join("")}</div>`;
}

const profileHint = () => profileText()
  ? `<div class="privacy-tip">📒 <span>已自动带入你的「关系档案」，将针对 TA 的性格与雷区定制分析。</span></div>`
  : `<div class="privacy-tip">📒 <span>建议先填<a href="#/profile" style="color:var(--pri);font-weight:600">「关系档案」</a>（30秒），让分析完全贴合TA的情况。</span></div>`;

// ---------------- 历史记录 ----------------
function saveHistory(kind, input, payload, result, mode) {
  const list = S.get("history", []);
  const item = { id: Date.now().toString(36), kind, time: Date.now(), input, payload, result, mode, followup: kind === "review" ? null : "na" };
  list.unshift(item);
  S.set("history", list.slice(0, 50));
  cloudPush();
  return item.id;
}

const KIND_META = {
  translate: { ico: "🔍", name: "潜台词翻译" },
  review: { ico: "🧩", name: "吵架复盘" },
  reply: { ico: "💬", name: "回复助手" },
  sandbox: { ico: "📮", name: "冲动消息沙盘推演" },
  duo: { ico: "👫", name: "双人盲盒报告" },
  reconcile: { ico: "💔", name: "关系去留冷静评估" },
};

// ---------------- 通用：分阶段智能加载与发起分析 ----------------
function stopSmartLoading() {
  if (window._loadTimer) { clearInterval(window._loadTimer); window._loadTimer = null; }
}

function startSmartLoading(box, kind) {
  stopSmartLoading();
  const stageMap = {
    sandbox: ["隐私敏感信息自动脱敏校验", "代入TA的依恋与防御本能模拟内心反应…", "量化踩雷反感率并生成体面替代话术…"],
    reconcile: ["隐私脱敏与安全边界筛查", "客观辨别假性赌气 vs 止损红线（拒绝画饼）…", "定制 14 天稳住情绪与体面行动步骤…"],
    review: ["隐私脱敏与情绪锚点识别", "双视角还原各自没被看见的核心需求…", "生成不卑微破冰台阶与避坑清单…"],
    reply: ["识别当前聊天语境与情绪温度", "匹配所选人设与TA的性格偏好…", "打磨 3 条自然不油腻的真人感回复…"],
    translate: ["隐私脱敏校验", "拆解表面字面意思背后的真实潜台词…", "生成 3 种不同分寸的接话方案…"],
  };
  const steps = stageMap[kind] || ["隐私敏感信息自动脱敏校验", "结合伴侣关系档案深度拆解…", "正在生成清醒具体建议…"];
  let sec = 0;
  const draw = () => {
    if (!box.isConnected) { stopSmartLoading(); return; }
    const idx = sec < 2 ? 0 : (sec < 7 ? 1 : 2);
    box.innerHTML = `<div class="smart-load">
      <div class="smart-load-top"><b><span style="display:inline-block;animation:beat 1s infinite">💗</span> AI 正在深度推演中…</b><span class="sec">已用时 ${sec}s</span></div>
      <ul class="smart-steps">
        ${steps.map((s, i) => `<li class="${i < idx ? "done" : (i === idx ? "active" : "")}">${i < idx ? "✅" : (i === idx ? "⏳" : "·")} ${esc(s)}</li>`).join("")}
      </ul>
    </div>`;
  };
  draw();
  window._loadTimer = setInterval(() => { sec += 1; draw(); }, 1000);
}

async function runAnalyze(kind, payload, inputSummary, box, render) {
  if (quotaLeft() <= 0 && !isVip()) { showPaywall("limit"); return; }
  startSmartLoading(box, kind);
  box.scrollIntoView({ behavior: "smooth", block: "start" });
  try {
    const res = await api("/api/analyze", { kind, payload });
    stopSmartLoading();
    if (res.mode === "error") { box.innerHTML = `<div class="error-note">😢 ${esc(res.error)}</div>`; return; }
    if (res.mode === "safety") { box.innerHTML = safetyHtml(res.result); return; }
    const hid = saveHistory(kind, inputSummary, payload, res.result, res.mode);
    box.innerHTML = render(res.result, res.mode, hid);
  } catch (e) {
    stopSmartLoading();
    if (e.isPaywall) {
      box.innerHTML = "";
      showPaywall(e.reason === "need_coach" ? "coach" : "limit");
      return;
    }
    box.innerHTML = `<div class="error-note">😢 ${esc(e.message)}</div>`;
  }
}

function safetyHtml(r) {
  return `<div class="safety"><h3>⚠️ 先照顾好你自己</h3><p style="line-height:1.7;font-size:14.5px">${esc(r.message)}</p><ul>${r.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul><p class="muted">你值得被温柔、安全地对待。如果只是气话用词夸张，可以换一种客观说法重新描述。</p></div>`;
}
const demoNote = (mode) => mode === "mock" ? `<div class="demo-note">🧪 当前是<b>演示模式</b>，返回的是结构化示例。配置 API Key 后即可获得实时深度推演。</div>` : "";
function feedbackHtml(hid, kind) {
  return `<div class="feedback" data-hid="${hid}">这次建议真实中肯吗？
    <button onclick="sendFeedback(this,'${hid}','${kind}',true)">👍 有帮助</button>
    <button onclick="sendFeedback(this,'${hid}','${kind}',false)">👎 套话没用</button></div>`;
}
function sendFeedback(btn, hid, kind, useful) {
  btn.parentElement.querySelectorAll("button").forEach((b) => b.classList.remove("on"));
  btn.classList.add("on");
  track("feedback", { kind, useful });
  toast(useful ? "收到！真实反馈会让翻译官越来越准 💜" : "抱歉没帮到点子上，我们已记录改进 🙏");
}
const replyBox = (text, meta = "", tag = "", scene = "", allowRewrite = true) => `<div class="reply-box">${tag ? `<span class="style-tag">${esc(tag)}</span>` : ""}<div class="txt">${esc(text)}</div><div class="meta"><span>${esc(meta)}</span><div style="display:flex;gap:6px;flex-shrink:0">${allowRewrite ? `<button class="copy" style="background:#fff0f6;color:#d64c8f" data-rewrite="${esc(text)}" data-scene="${esc(scene || tag || "恋爱沟通")}">🎭 换人设/换几句</button>` : ""}<button class="copy" data-copy="${esc(text)}">复制</button></div></div></div>`;

// ---------------- 话术工坊：按人设改写（已接入后端防白嫖额度控制） ----------------
function openRewriteModal(original, scene) {
  const defaultCat = (scene.includes("和好") || scene.includes("收尾") || scene.includes("破冰") || scene.includes("陪跑") || scene.includes("降温")) ? "吵架和好" : "日常必备";
  const pref = S.get("rewrite_pref", { persona: defaultCat === "吵架和好" ? "rcbbw" : "gqs", cat: defaultCat });
  let cur = pref.persona;
  let curCat = pref.cat || defaultCat;
  const shown = [original];

  openModal(`<h3>🎭 换人设 / 换一批话术</h3>
    <p class="muted" style="background:#faf8ff;padding:8px 10px;border-radius:10px;font-size:12.5px">原参考：${esc(original)}</p>
    <div class="sub-lbl">选择你希望呈现的说话分寸</div>
    <div class="tabs" id="rw_tabs">${PERSONA_CATS.map((c) => `<span class="t ${c === curCat ? "on" : ""}" data-cat="${c}">${c}</span>`).join("")}</div>
    <div class="persona-grid" id="rw_grid" style="max-height:190px;overflow-y:auto"></div>
    <div id="rw_extra"></div>
    <div class="sub-lbl">微调要求<em>选填</em></div>
    <input type="text" id="rw_custom" maxlength="80" placeholder="例如：再简短克制一点、别太卑微、带点台阶" />
    <div class="row" style="margin-top:12px">
      <button class="btn" id="rw_go" style="margin-top:0">🔄 生成 3 条新话术</button>
    </div>
    <div id="rw_res"></div>
    <button class="btn ghost" onclick="closeModal()">关闭</button>`);

  const drawExtra = () => {
    const p = PERSONAS.find((x) => x.id === cur);
    if (p?.extra === "mbti") $("#rw_extra").innerHTML = `<div class="sub-lbl">选择人格类型</div><select id="rw_ex">${MBTI_LIST.map((m) => `<option>${m}</option>`).join("")}</select>`;
    else if (p?.extra === "xz") $("#rw_extra").innerHTML = `<div class="sub-lbl">选择星座</div><select id="rw_ex">${XZ_LIST.map((m) => `<option>${m}</option>`).join("")}</select>`;
    else $("#rw_extra").innerHTML = "";
  };
  const drawGrid = (cat) => {
    curCat = cat;
    $("#rw_grid").innerHTML = PERSONAS.filter((p) => p.cat === cat).map((p) => `<div class="persona ${p.id === cur ? "on" : ""}" data-id="${p.id}"><div class="e">${p.emoji}</div><b>${p.name}</b><span>${p.desc}</span></div>`).join("");
    drawExtra();
  };
  $("#rw_tabs").onclick = (e) => {
    const t = e.target.closest(".t"); if (!t) return;
    $$("#rw_tabs .t").forEach((x) => x.classList.toggle("on", x === t));
    drawGrid(t.dataset.cat);
  };
  $("#rw_grid").onclick = (e) => {
    const p = e.target.closest(".persona"); if (!p) return;
    cur = p.dataset.id;
    $$("#rw_grid .persona").forEach((x) => x.classList.toggle("on", x === p));
    drawExtra();
  };
  drawGrid(curCat);

  $("#rw_go").onclick = async () => {
    if (quotaLeft() <= 0 && !isVip()) { showPaywall("limit"); return; }
    const p = PERSONAS.find((x) => x.id === cur) || PERSONAS[0];
    const persona = { name: p.name, desc: p.desc, extra: $("#rw_ex")?.value || "" };
    S.set("rewrite_pref", { persona: cur, cat: p.cat });
    const btn = $("#rw_go");
    btn.disabled = true;
    $("#rw_res").innerHTML = loadingHtml(`正在用「${p.name}」风格为你定制 3 条…`);
    try {
      const res = await api("/api/analyze", {
        kind: "rewrite",
        payload: { original, scene, persona, custom: $("#rw_custom").value.trim(), avoid_prev: shown, profile: profileText() },
      });
      if (res.mode === "error") { $("#rw_res").innerHTML = `<div class="error-note">😢 ${esc(res.error)}</div>`; btn.disabled = false; return; }
      if (res.mode === "safety") { $("#rw_res").innerHTML = safetyHtml(res.result); btn.disabled = false; return; }
      const vars = res.result.variants || [];
      vars.forEach((v) => v.text && shown.push(v.text));
      track("rewrite", { persona: p.name, scene });
      $("#rw_res").innerHTML = `<div style="margin-top:12px">
        <div class="sub-lbl">✨ 「${esc(p.emoji + p.name)}」风格新版本</div>
        ${vars.map((v) => replyBox(v.text, v.why ? "💡 " + v.why : "", "", scene, false)).join("")}
      </div>`;
      btn.textContent = "🔄 不满意，再换一批";
    } catch (e) {
      if (e.isPaywall) { showPaywall("limit"); return; }
      $("#rw_res").innerHTML = `<div class="error-note">😢 ${esc(e.message)}</div>`;
    } finally {
      if ($("#rw_go")) $("#rw_go").disabled = false;
    }
  };
}

// =========================================================
//                        核心页面
// =========================================================

// ---------------- 首页 ----------------
function pageHome() {
  const u = SERVER.user;
  const needRestartNotice = !SERVER.v ? `<div class="demo-note">🔄 <b>代码已升级至 V1.0 云端数据库版</b>：请关闭后台黑色窗口并重新双击一次 <code>启动.bat</code> 即可激活 SQLite 账号与新功能。</div>` : "";
  $("#app").innerHTML = `
    <div class="hero">
      <h1>吵架翻译官</h1>
      <p>不站队 · 不画饼 · 帮你们听懂彼此与清醒决策</p>
      <div class="top-bar">
        <span class="badge" style="margin-top:0">${SERVER.mode === "ai" ? "✅ AI 已就绪" : "🧪 演示模式"} · ${quotaBadgeText()}</span>
        <span class="acct-pill" onclick="${u ? "location.hash='#/me'" : "openAuthModal()"}">${u ? `☁️ ${esc(u.nickname)}` : "🔐 登录防丢记录"}</span>
      </div>
    </div>
    ${needRestartNotice}
    ${coachBanner()}
    ${followupBanner()}
    <div class="grid2">
      <div class="feature big" onclick="location.hash='#/translate'"><div class="ico">🔍</div><div><b>潜台词翻译</b><span>"你随便吧 / 算了"到底什么意思？秒懂TA没说出口的需求</span></div><span class="tag">高频</span></div>
      <div class="feature" onclick="location.hash='#/review'"><div class="ico">🧩</div><b>吵架复盘</b><span>不站队拆解双方委屈，拿到体面破冰台阶</span></div>
      <div class="feature" onclick="location.hash='#/reply'"><div class="ico">💬</div><b>回复助手</b><span>27 种分寸人设，自然得体不油腻不卑微</span></div>
      <div class="feature big" style="background:linear-gradient(135deg,#fff5f7 0%,#f3eeff 100%)" onclick="location.hash='#/sandbox'"><div class="ico">📮</div><div><b>冲动消息沙盘推演</b><span>想发小作文质问或求和？先别发！模拟TA收到后的真实反感度</span></div><span class="tag" style="background:#ff5c7c">防踩雷</span></div>
      <div class="feature big" onclick="location.hash='#/duo'"><div class="ico">👫</div><div><b>双人盲盒模式</b><span>吵架双视角公证 & 日常默契盲答，双方写完同时解锁</span></div><span class="tag" style="background:var(--pri)">独占</span></div>
      <div class="feature big" onclick="location.hash='#/reconcile'"><div class="ico">💔</div><div><b>关系去留冷静评估</b><span>不卖“包复合”假饼！辨清假性赌气还是该及时停手止损</span></div><span class="tag">清醒</span></div>
    </div>
    <div class="footer-note">我们坚持：不站队 · 不画饼包复合 · 不教 PUA 套路 · 不制造性别对立<br/>AI 建议仅供参考，不替代专业心理咨询</div>`;
}

function followupBanner() {
  const list = S.get("history", []);
  const item = list.find((h) => h.kind === "review" && !h.followup && Date.now() - h.time > 3 * 24 * 3600 * 1000);
  if (!item) return "";
  return `<div class="banner" id="fu"><b>💌 ${fmtTime(item.time)} 复盘的那件事，你们沟通开了吗？</b>
    <p class="muted" style="margin:4px 0 0">${esc((item.input || "").slice(0, 40))}</p>
    <div class="chips"><span class="chip" onclick="followup('${item.id}','和好了')">🥰 和好了</span><span class="chip" onclick="followup('${item.id}','还在冷战')">😶 还在冷战</span><span class="chip" onclick="followup('${item.id}','更糟了')">😣 更糟了</span></div></div>`;
}
function followup(id, result) {
  const list = S.get("history", []);
  const it = list.find((h) => h.id === id);
  if (it) it.followup = result;
  S.set("history", list);
  cloudPush();
  track("followup", { result });
  if (result === "和好了") {
    openModal(`<h3>🎉 真替你们开心！</h3><p class="muted">趁现在气氛好，可以用「双人盲盒模式」一起约定一个下次情绪上头时的“暂停暗号”。</p><button class="btn" onclick="closeModal()">好的</button>`, { center: true });
  } else {
    openModal(`<h3>💗 没关系，慢慢来</h3><p class="muted">沟通需要时间。如果心里憋了一段话想发给TA，建议先丢进「冲动消息沙盘推演」测测风险。</p><button class="btn" onclick="closeModal();location.hash='#/sandbox'">去沙盘推演测一下</button><button class="btn ghost" onclick="closeModal()">先不用</button>`, { center: true });
  }
  const fu = $("#fu"); if (fu) fu.remove();
}

// ---------------- 潜台词翻译 ----------------
function pageTranslate() {
  const examples = ["你随便吧", "我没事", "你忙你的吧", "哦", "你开心就好", "算了，不说了"];
  $("#app").innerHTML = `${head("🔍 潜台词翻译", "TA这句话背后真正想表达什么？")}
    <div class="card">
      <label class="lbl" style="margin-top:0">TA对你说了什么？</label>
      <textarea id="t_text" maxlength="300" placeholder="把TA的原话粘贴进来，例如：你随便吧"></textarea>
      <div class="sub-lbl">常见高频潜台词一键试：</div>
      <div class="chips">${examples.map((e) => `<span class="chip" onclick="$('#t_text').value='${e}'">${e}</span>`).join("")}</div>
      <label class="lbl">当时是什么情况？<em>选填，写了更准</em></label>
      <input type="text" id="t_ctx" maxlength="200" placeholder="例如：我说周末要加班改期约会，TA回了这句" />
      ${profileHint()}
      <button class="btn" id="t_go">翻译潜台词</button>
      ${privacyTip}
    </div>
    <div id="result"></div>`;
  $("#t_go").onclick = () => {
    const text = $("#t_text").value.trim();
    if (!text) return toast("先输入TA说的话");
    runAnalyze("translate", { text, context: $("#t_ctx").value.trim(), profile: profileText() }, text, $("#result"), renderTranslate);
  };
}

function renderTranslate(r, mode, hid) {
  return `${demoNote(mode)}${traitsHtml(r.used_traits)}
    <div class="bubble">${esc(r.comfort)}</div>
    <div class="card"><h3>🔍 TA可能想表达的潜台词</h3>${(r.meanings || []).map((m, i) => `<div class="item"><b>${i + 1}. ${esc(m.title)}</b><p>${esc(m.detail)}</p></div>`).join("")}</div>
    <div class="highlight">💡 TA真正需要的：${esc(r.real_need)}</div>
    <div class="card"><h3>💬 你可以这样接话</h3>${(r.replies || []).map((x) => replyBox(x.text, "", x.style)).join("")}</div>
    <div class="card"><h3>🚫 千万别这样回</h3><p>${esc(r.avoid)}</p></div>
    <div class="row"><button class="btn ghost" onclick="shareCard('${hid}')">📤 生成分享卡片</button><button class="btn ghost" onclick="location.hash='#/sandbox'">📮 测测我想回的话</button></div>
    ${feedbackHtml(hid, "translate")}`;
}

// ---------------- 吵架复盘 ----------------
const REVIEW_DEMOS = [
  { tag: "🎮 示例1：打游戏忘接我", feel: ["委屈", "生气"], stage: "稳定期", story: "昨天我加班到晚上十点半，下大雨，TA明明下午答应好开车来接我，结果我站在公司楼下打了三个电话都没接。最后我自己打车淋湿回到家，发现TA在戴着耳机打游戏说忘了看时间。我特别委屈说了句“你心里根本就没有我”，TA居然反过来嫌我烦说“至于吗？你这不是已经回来了吗”，然后我们冷战到现在谁也没理谁。" },
  { tag: "📱 示例2：异地恋嫌回复敷衍", feel: ["失望", "委屈"], stage: "热恋期", story: "我们异地恋三个月，这周我跟TA分享日常拍的照片和工作上的烦心事，TA每次都隔两三个小时只回一个“摸摸”“嗯嗯早点睡”。昨晚我忍不住问TA是不是觉得跟我聊天很没意思，TA说最近项目忙压力大让我别无理取闹，说完直接关机睡觉了。" },
  { tag: "🎁 示例3：纪念日期待落空", feel: ["失望", "迷茫"], stage: "稳定期", story: "今天是我们在一起一周年，我提前两周就暗示过想一起吃顿正式的晚餐，还精心准备了礼物。结果TA今天下班空手回来，说完全忘了今天是纪念日，还说“老夫老妻天天都在一起没必要搞这些形式主义”，我气得把礼物收起来进了卧室。" },
];

function pageReview(prefill = "") {
  $("#app").innerHTML = `${head("🧩 吵架复盘", "不站队看清矛盾，找到体面台阶")}
    <div class="card">
      <label class="lbl" style="margin-top:0">发生了什么？</label>
      <div class="sub-lbl" style="margin-top:0">✨ 没空打字？点一下直接填入高频真实案例体验：</div>
      <div class="chips" id="rv_demos" style="margin-bottom:8px">${REVIEW_DEMOS.map((d, i) => `<span class="chip" data-idx="${i}">${esc(d.tag)}</span>`).join("")}</div>
      <textarea id="r_story" maxlength="2000" style="min-height:150px" placeholder="尽量还原经过和双方说过的话……">${esc(prefill)}</textarea>
      <div class="counter"><span id="r_cnt">0</span>/2000</div>
      <label class="lbl">你现在的感受<em>可多选</em></label>
      ${chipsHtml("feel", FEELINGS, [], true)}
      <label class="lbl">你们的关系阶段</label>
      ${chipsHtml("stage", STAGES, [S.get("profile")?.stage].filter(Boolean))}
      ${profileHint()}
      <button class="btn" id="r_go">开始客观复盘</button>
      ${privacyTip}
    </div>
    <div id="result"></div>`;
  const ta = $("#r_story");
  const upd = () => ($("#r_cnt").textContent = ta.value.length);
  ta.oninput = upd; upd();
  $("#rv_demos").onclick = (e) => {
    const c = e.target.closest(".chip[data-idx]"); if (!c) return;
    const d = REVIEW_DEMOS[Number(c.dataset.idx)];
    ta.value = d.story; upd();
    $$('.chip[data-g="feel"]').forEach((x) => x.classList.toggle("on", d.feel.includes(x.dataset.v)));
    $$('.chip[data-g="stage"]').forEach((x) => x.classList.toggle("on", x.dataset.v === d.stage));
    toast("已填入案例，点击下方「开始客观复盘」即可体验 ✨");
  };
  $("#r_go").onclick = () => {
    const story = ta.value.trim();
    if (story.length < 15) return toast("再多写一点细节吧（至少 15 个字）");
    runAnalyze("review", { story, feeling: getChips("feel").join("、"), stage: getChips("stage")[0] || "", profile: profileText() }, story, $("#result"), renderReview);
  };
}

function ratioHtml(a, b, la, lb, note) {
  return `<div class="card"><h3>⚖️ 互动责任参考 <button class="copy" style="margin-left:auto" onclick="this.closest('.card').querySelector('.rb').classList.toggle('hidden');this.textContent=this.textContent==='显示'?'隐藏':'显示'">显示</button></h3>
    <p class="muted">默认隐藏：感情不是法庭，看清自己手里的主动权比争输赢更重要。</p>
    <div class="rb hidden"><div class="ratio-bar"><div style="width:${a}%;background:var(--pri)">${la} ${a}%</div><div style="width:${b}%;background:var(--pri2)">${lb} ${b}%</div></div><p class="muted">${esc(note || "")}</p></div></div>`;
}

function renderReview(r, mode, hid) {
  const ratio = r.ratio || {};
  return `${demoNote(mode)}${traitsHtml(r.used_traits)}
    <div class="bubble">${esc(r.comfort)}</div>
    <div class="card"><h3>📌 这次矛盾的本质</h3><p><b>${esc(r.summary)}</b></p>${(r.conflicts || []).map((c) => `<div class="item"><b>· ${esc(c.point)}</b><p>${esc(c.explain)}</p></div>`).join("")}</div>
    <div class="card"><h3>💞 你们各自没被满足的需要</h3><div class="need-row"><div class="need me"><b>你需要</b>${esc(r.my_need)}</div><div class="need ta"><b>TA需要</b>${esc(r.ta_need)}</div></div></div>
    <div class="highlight">${esc(r.unseen)}</div>
    <div class="card"><h3>🗣️ 体面破冰话术</h3>${(r.scripts || []).map((s) => replyBox(s.text, "", s.title)).join("")}</div>
    <div class="card"><h3>🗓️ 破冰行动步骤</h3><div class="plan">${(r.plan || []).map((p) => `<div class="step"><b>${esc(p.day)}</b><p>${esc(p.action)}</p></div>`).join("")}</div></div>
    <div class="card"><h3>🚫 接下来千万别做</h3><ul class="avoid">${(r.avoid || []).map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>
    ${ratioHtml(ratio.me, ratio.ta, "你", "TA", ratio.note)}
    <div class="card" style="background:linear-gradient(135deg,#fff,#f3eeff)"><h3>👫 想听听TA心里的版本？</h3><p class="muted">单人视角难免有盲区。发个双人盲盒链接给TA，在互不可见的情况下写下各自委屈，AI 做中立公证人。</p><button class="btn" onclick="startDuoFrom('${hid}')">邀请TA开启双人盲盒调解</button></div>
    <div class="row"><button class="btn ghost" onclick="shareCard('${hid}')">📤 生成分享卡片</button></div>
    ${feedbackHtml(hid, "review")}`;
}

// ---------------- 回复助手 ----------------
function pageReply() {
  const last = S.get("reply_pref", { persona: "gqs", cat: "日常必备", target: {} });
  const replyExamples = [
    { m: "刚忙完，你睡了吗？", c: "暧昧期，对方深夜主动找我" },
    { m: "算了，当我没说，你先忙你的吧", c: "刚才约周末见面没定下来，对方有点闹情绪" },
    { m: "昨天确实是我说话太重了，你吃早饭没？", c: "冷战第二天，对方主动递了台阶" },
  ];
  $("#app").innerHTML = `${head("💬 回复助手", "27 种说话分寸，自然得体不套路")}
    <div class="card">
      <label class="lbl" style="margin-top:0">TA发来的消息</label>
      <div class="chips" id="rp_demos" style="margin-bottom:8px">${replyExamples.map((x, i) => `<span class="chip" data-idx="${i}">试一试：“${esc(x.m.slice(0, 10))}…”</span>`).join("")}</div>
      <textarea id="p_msg" maxlength="500" placeholder="例如：在干嘛呢？ / 刚才是我说话重了"></textarea>
      <label class="lbl">聊天背景<em>选填</em></label>
      <input type="text" id="p_ctx" maxlength="200" placeholder="例如：冷战两天后TA第一次主动发消息" />
      <label class="lbl">选择你的回复风格</label>
      <div class="tabs" id="p_tabs">${PERSONA_CATS.map((c) => `<span class="t ${c === last.cat ? "on" : ""}" data-cat="${c}">${c}</span>`).join("")}</div>
      <div class="persona-grid" id="p_grid"></div>
      <div id="p_extra"></div>
      <details class="more" open><summary>🎯 设置TA的类型（让分寸更精准）▾</summary>
        ${Object.entries(TARGET_OPTIONS).map(([k, o]) => `<div class="sub-lbl">${o.label}</div>${chipsHtml("tg_" + k, o.items, [last.target[k] || (k === "stage" ? S.get("profile")?.stage : "")].filter(Boolean))}`).join("")}
        <div class="sub-lbl">其他补充</div><input type="text" id="p_tx" maxlength="100" placeholder="例如：TA比较慢热、最近工作很忙" value="${esc(last.target.extra || "")}" />
      </details>
      ${profileHint()}
      <button class="btn" id="p_go">生成回复</button>
      ${privacyTip}
    </div>
    <div id="result"></div>`;

  let cur = last.persona;
  const drawExtra = () => {
    const p = PERSONAS.find((x) => x.id === cur);
    if (p?.extra === "mbti") $("#p_extra").innerHTML = `<div class="sub-lbl">选择人格类型</div><select id="p_ex">${MBTI_LIST.map((m) => `<option>${m}</option>`).join("")}</select>`;
    else if (p?.extra === "xz") $("#p_extra").innerHTML = `<div class="sub-lbl">选择星座</div><select id="p_ex">${XZ_LIST.map((m) => `<option>${m}</option>`).join("")}</select>`;
    else $("#p_extra").innerHTML = "";
  };
  const drawGrid = (cat) => {
    $("#p_grid").innerHTML = PERSONAS.filter((p) => p.cat === cat).map((p) => `<div class="persona ${p.id === cur ? "on" : ""}" data-id="${p.id}"><div class="e">${p.emoji}</div><b>${p.name}</b><span>${p.desc}</span></div>`).join("");
    drawExtra();
  };
  $("#p_tabs").onclick = (e) => {
    const t = e.target.closest(".t"); if (!t) return;
    $$("#p_tabs .t").forEach((x) => x.classList.toggle("on", x === t));
    drawGrid(t.dataset.cat);
  };
  $("#p_grid").onclick = (e) => {
    const p = e.target.closest(".persona"); if (!p) return;
    cur = p.dataset.id;
    $$("#p_grid .persona").forEach((x) => x.classList.toggle("on", x === p));
    drawExtra();
  };
  drawGrid(last.cat);
  $("#rp_demos").onclick = (e) => {
    const c = e.target.closest(".chip[data-idx]"); if (!c) return;
    const d = replyExamples[Number(c.dataset.idx)];
    $("#p_msg").value = d.m;
    $("#p_ctx").value = d.c;
  };

  $("#p_go").onclick = () => {
    const message = $("#p_msg").value.trim();
    if (!message) return toast("先输入TA发来的消息");
    const p = PERSONAS.find((x) => x.id === cur);
    const persona = { name: p.name, desc: p.desc, extra: $("#p_ex")?.value || "" };
    const target = {};
    Object.keys(TARGET_OPTIONS).forEach((k) => { const v = getChips("tg_" + k)[0]; if (v) target[k] = v; });
    target.extra = $("#p_tx").value.trim();
    S.set("reply_pref", { persona: cur, cat: p.cat, target });
    runAnalyze("reply", { message, context: $("#p_ctx").value.trim(), persona, target, profile: profileText() }, `${p.emoji}${p.name}｜${message}`, $("#result"), renderReply);
  };
}

function renderReply(r, mode, hid) {
  return `${demoNote(mode)}${traitsHtml(r.used_traits)}
    <div class="card"><h3>👀 TA此刻的状态信号</h3><p>${esc(r.read)}</p></div>
    <div class="card"><h3>💬 推荐回复</h3>${(r.replies || []).map((x) => replyBox(x.text, x.why ? "💡 " + x.why : "")).join("")}</div>
    <div class="card"><h3>🚀 接下来怎么聊</h3><p>${esc(r.next_step)}</p>${r.tip ? `<p class="muted">📝 ${esc(r.tip)}</p>` : ""}</div>
    <button class="btn ghost" onclick="$('#p_go').scrollIntoView({behavior:'smooth',block:'center'})">🔄 换个人设再试试</button>
    ${feedbackHtml(hid, "reply")}`;
}

// ---------------- 📮 冲动消息沙盘推演（反通用AI讨好偏见核心武器） ----------------
const SANDBOX_DEMOS = [
  { tag: "🔥 示例1：冷战3天发长文质问", ctx: "冷战第3天，刚看见TA给共同好友朋友圈点赞却一直没回我消息", draft: "我想问你这三天到底什么意思？你明明有空刷朋友圈给别人点赞，就是没空回我一句话是吗？如果你觉得我们没必要继续了你就直说，不用这样冷暴力逼我，我真的很累了，今晚你必须给我一个明确的态度！" },
  { tag: "🥺 示例2：卑微认错求别分开", ctx: "昨晚吵凶了对方说累了想分开静一静", draft: "求求你别不要我好不好，昨晚全都是我的错，我不该脾气急，你让我改什么我都改，以后我再也不粘着你、再也不翻你手机了，只要你别跟我分手怎么都行，我真的不能没有你……" },
  { tag: "🕊️ 示例3：克制体面留白（低危对照）", ctx: "前天因为琐事拌嘴后气氛有点僵，想主动缓和但不卑微", draft: "刚路过楼下看到你最爱吃的那家栗子出炉了，顺手买了一袋挂你门把手上啦，趁热吃，你先忙不用急着回我～" },
];

function pageSandbox() {
  const pre = S.get("sandbox_prefill", ""); S.del("sandbox_prefill");
  $("#app").innerHTML = `${head("📮 冲动消息沙盘推演", "发给TA之前，先看TA收到后有多反感")}
    <div class="card">
      <div class="sunshine-box" style="margin-top:0">
        💡 <b>为什么别直接问通用 AI？</b>通用 AI 习惯顺着你润色小作文，结果发过去直接被冷处理。这里会站在<b>TA的真实性格本能</b>为你做残酷真实的后果推演。
      </div>
      <div class="sub-lbl">✨ 一键点击体验不同消息的踩雷率对比：</div>
      <div class="chips" id="sb_demos" style="margin-bottom:6px">${SANDBOX_DEMOS.map((d, i) => `<span class="chip" data-idx="${i}">${esc(d.tag)}</span>`).join("")}</div>
      <label class="lbl">把你现在想发给TA的话粘贴进来（绝不会真发出去）</label>
      <textarea id="sb_draft" maxlength="1500" style="min-height:130px" placeholder="例如：我想问你这三天到底什么意思？如果你觉得没必要继续了你就直说……">${esc(pre)}</textarea>
      <label class="lbl">你们当前处于什么状态？<em>选填</em></label>
      <input type="text" id="sb_ctx" maxlength="200" placeholder="例如：冷战第3天，TA刚发了朋友圈但没回我微信" />
      ${profileHint()}
      <button class="btn" id="sb_go">🔍 模拟TA收到后的真实反应</button>
      <button class="btn ghost" style="margin-top:10px;border-color:#ff5c7c;color:#ff5c7c" onclick="openSosModal()">🚨 我现在情绪很崩，点我紧急冷静</button>
      ${privacyTip}
    </div>
    <div id="result"></div>`;

  $("#sb_demos").onclick = (e) => {
    const c = e.target.closest(".chip[data-idx]"); if (!c) return;
    const d = SANDBOX_DEMOS[Number(c.dataset.idx)];
    $("#sb_draft").value = d.draft;
    $("#sb_ctx").value = d.ctx;
    toast("已填入示例，点击「模拟TA收到后的真实反应」看推演 ✨");
  };
  $("#sb_go").onclick = () => {
    const draft = $("#sb_draft").value.trim();
    if (draft.length < 4) return toast("先输入你打算发给TA的那句话");
    runAnalyze("sandbox", { draft, context: $("#sb_ctx").value.trim(), profile: profileText() }, draft, $("#result"), renderSandbox);
  };
}

function renderSandbox(r, mode, hid) {
  const score = Math.max(0, Math.min(100, Number(r.backfire_score) || 65));
  const color = score >= 70 ? "#e53958" : (score >= 40 ? "#ff8a3d" : "#19b37d");
  return `${demoNote(mode)}${traitsHtml(r.used_traits)}
    <div class="card">
      <h3>🎯 发送风险推演结论</h3>
      <div class="meter-wrap">
        <div class="meter-head">
          <span><b>${esc(r.verdict || "风险评估")}</b></span>
          <span class="meter-score" style="color:${color}">踩雷率 ${score}%</span>
        </div>
        <div class="meter-track"><div class="meter-fill" style="width:${score}%;background:${color}"></div></div>
      </div>
      <div class="thought-box">
        <small>💭 模拟 TA 手机亮起、看完你这段话第一秒的真实内心独白：</small>
        ${esc(r.ta_inner_thought)}
      </div>
      <p style="margin-top:12px"><b>🔮 若真发出去，未来 24h 大概率结局：</b><br/>${esc(r.likely_outcome)}</p>
    </div>
    ${r.risk_points?.length ? `<div class="card"><h3>⚡ 这段话踩中了哪些雷区</h3><ul class="avoid">${r.risk_points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
    <div class="card"><h3>🕊️ 保住自尊的替代方案</h3>
      ${(r.alternatives || []).map((a) => replyBox(a.text, a.why ? "💡 " + a.why : "", a.label, "低压力沟通")).join("")}
    </div>
    ${feedbackHtml(hid, "sandbox")}`;
}

// ---------------- 🚨 凌晨防手贱冷静急救室 ----------------
function openSosModal(defaultTrigger = "") {
  const prof = S.get("profile") || {};
  let tone = "tough";
  openModal(`<h3>🚨 防手贱紧急冷静室</h3>
    <p class="muted">冲动的情绪峰值通常只有 10～15 分钟。在按下微信发送键前，让我先接住你。</p>
    ${prof.mines ? `<div class="demo-note" style="margin-top:8px">⚡ <b>档案雷区提醒：</b>你曾记下 TA 的雷区是「${esc(prof.mines)}」，现在冲动发消息极易撞枪口！</div>` : ""}
    <label class="lbl">选择你现在需要的干预方式</label>
    <div class="row">
      <div class="topic-card on" id="sos_tough"><b>🔨 清醒骂醒我</b><span>嘴毒心热，一针见血戳破侥幸心理</span></div>
      <div class="topic-card" id="sos_gentle"><b>💗 温柔抱抱我</b><span>深夜共情安抚，陪你熬过这波难受</span></div>
    </div>
    <label class="lbl" style="margin-top:10px">此刻最让你破防/手痒的念头<em>选填</em></label>
    <input type="text" id="sos_trig" maxlength="150" value="${esc(defaultTrigger)}" placeholder="例如：看到TA在线却不找我，好想问个明白" />
    <button class="btn" id="sos_go" style="background:linear-gradient(135deg,#ff4d6d,#ff7a45)">立刻帮我踩住刹车</button>
    <div id="sos_res"></div>
    <button class="btn ghost" onclick="closeModal()">我冷静下来了，关闭</button>`);

  const setTone = (t) => {
    tone = t;
    $("#sos_tough").classList.toggle("on", t === "tough");
    $("#sos_gentle").classList.toggle("on", t === "gentle");
  };
  $("#sos_tough").onclick = () => setTone("tough");
  $("#sos_gentle").onclick = () => setTone("gentle");

  $("#sos_go").onclick = async () => {
    if (quotaLeft() <= 0 && !isVip()) { showPaywall("limit"); return; }
    const btn = $("#sos_go");
    btn.disabled = true;
    $("#sos_res").innerHTML = loadingHtml(tone === "tough" ? "清醒军师正在赶来帮你踩刹车…" : "正在给你一个温暖的拥抱…");
    try {
      const res = await api("/api/analyze", {
        kind: "sos",
        payload: { tone, trigger: $("#sos_trig").value.trim(), profile: profileText() },
      });
      if (res.mode === "error") { $("#sos_res").innerHTML = `<div class="error-note">${esc(res.error)}</div>`; btn.disabled = false; return; }
      if (res.mode === "safety") { $("#sos_res").innerHTML = safetyHtml(res.result); btn.disabled = false; return; }
      const r = res.result;
      track("sos_used", { tone });
      $("#sos_res").innerHTML = `${traitsHtml(r.used_traits)}
        <div class="card" style="border:2px solid #ffd0dc;background:#fffafb">
          <h3 style="color:#d6335c">${tone === "tough" ? "🔨" : "💗"} ${esc(r.headline)}</h3>
          <p>${esc(r.wake_up_call)}</p>
          <div class="sub-lbl" style="color:#2b2540;font-weight:600">📌 此刻不能发消息的 3 个清醒事实：</div>
          <ul class="avoid">${(r.reality_checks || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <div class="sunshine-box" style="margin-bottom:0">🏃 <b>现在立刻做这个 3 分钟动作：</b><br/>${esc(r.micro_action)}</div>
        </div>`;
      btn.textContent = "🔄 再给我一点力量";
    } catch (e) {
      if (e.isPaywall) { showPaywall("limit"); return; }
      $("#sos_res").innerHTML = `<div class="error-note">${esc(e.message)}</div>`;
    } finally {
      if ($("#sos_go")) $("#sos_go").disabled = false;
    }
  };
}

// ---------------- 👫 双人盲盒模式（吵架调解 + 3大日常默契盲答） ----------------
const DUO_TOPICS = [
  { key: "conflict", ico: "🧩", title: "吵架双视角调解", desc: "同一件事各讲各的版本，消除误会", ph: "尽量客观描述这件事在你眼里是怎么发生的，以及你当时真正的感受…" },
  { key: "grievance", ico: "💬", title: "没说出口的小委屈", desc: "日常盲答：最近一次悄悄失落的瞬间", ph: "写下最近相处中一件你其实有点委屈/失落，但当时怕伤感情没明说的小事…" },
  { key: "soothe", ico: "🩹", title: "吵架怎么哄说明书", desc: "日常盲答：我情绪上头时最需要什么", ph: "写下当你生气或沉默时，你内心最希望TA怎么做？最害怕TA做什么？" },
  { key: "future", ico: "🔮", title: "关系下一步安全感", desc: "日常盲答：最期待与最担心的一件事", ph: "关于我们接下来的相处，写下你最期待的一件事，以及心里最隐约担心的一件事…" },
];

function startDuoFrom(hid) {
  const it = S.get("history", []).find((h) => h.id === hid);
  S.set("duo_prefill", it?.payload?.story || "");
  location.hash = "#/duo";
}

function duoLink(id) {
  let origin = location.origin;
  if (["localhost", "127.0.0.1"].includes(location.hostname) && SERVER.lan) origin = `${location.protocol}//${SERVER.lan}:${location.port}`;
  return `${origin}/#/duo/${id}`;
}

function pageDuo(args) {
  if (args[0]) return pageDuoDetail(args[0]);
  const prefill = S.get("duo_prefill", ""); S.del("duo_prefill");
  const mine = S.get("duo_owned", []);
  let curTopic = DUO_TOPICS[0];

  $("#app").innerHTML = `${head("👫 双人盲盒模式", "豆包做不到的双人隔离公证桌")}
    <div class="card">
      <h3>选择盲盒对话主题</h3>
      <p class="muted" style="margin-top:-4px;margin-bottom:10px">双方在<b>完全看不到对方写什么</b>的前提下各自填写，只有两人都提交后才同时解锁中立报告。</p>
      <div class="topic-grid" id="d_topics">
        ${DUO_TOPICS.map((t, i) => `<div class="topic-card ${i === 0 ? "on" : ""}" data-k="${t.key}"><b>${t.ico} ${t.title}</b><span>${t.desc}</span></div>`).join("")}
      </div>
      <label class="lbl" id="d_lbl">你心里的真实想法</label>
      <textarea id="d_story" maxlength="2000" style="min-height:135px" placeholder="${esc(curTopic.ph)}">${esc(prefill)}</textarea>
      <label class="lbl">希望TA看到你的称呼<em>选填</em></label>
      <input type="text" id="d_name" maxlength="12" placeholder="例如：宝宝 / 小林" />
      <button class="btn" id="d_go">生成双人盲盒邀请链接</button>
      ${privacyTip}
    </div>
    <div id="result"></div>
    ${mine.length ? `<div class="card"><h3>我发起的双人盲盒</h3>${mine.map((d) => `<div class="list-item" onclick="location.hash='#/duo/${d.id}'"><div class="ico">💌</div><div class="c"><b>${esc(d.topic_title || "双人盲盒")} · ${fmtTime(d.time)}</b><p>${esc(d.story.slice(0, 40))}</p></div>›</div>`).join("")}</div>` : ""}`;

  $("#d_topics").onclick = (e) => {
    const card = e.target.closest(".topic-card"); if (!card) return;
    curTopic = DUO_TOPICS.find((x) => x.key === card.dataset.k) || DUO_TOPICS[0];
    $$("#d_topics .topic-card").forEach((c) => c.classList.toggle("on", c === card));
    $("#d_story").placeholder = curTopic.ph;
  };

  $("#d_go").onclick = async () => {
    const story = $("#d_story").value.trim();
    if (story.length < 8) return toast("再多写一点真心话吧（至少 8 个字）");
    $("#d_go").disabled = true;
    try {
      const res = await api("/api/duo/create", {
        payload: {
          story,
          name: $("#d_name").value.trim(),
          topic_key: curTopic.key,
          topic_title: curTopic.title,
          topic_prompt: curTopic.ph,
          profile: profileText(),
        },
      });
      if (res.mode === "safety") { $("#result").innerHTML = safetyHtml(res.result); return; }
      const owned = S.get("duo_owned", []);
      owned.unshift({ id: res.id, time: Date.now(), topic_title: curTopic.title, story });
      S.set("duo_owned", owned.slice(0, 20));
      cloudPush();
      location.hash = "#/duo/" + res.id;
    } catch (e) { toast(e.message); } finally { const b = $("#d_go"); if (b) b.disabled = false; }
  };
}

async function pageDuoDetail(id, forcePartnerView = false) {
  if (window._duoPollTimer) { clearInterval(window._duoPollTimer); window._duoPollTimer = null; }
  $("#app").innerHTML = `${head("👫 双人盲盒公证")}<div id="result">${loadingHtml("加载盲盒状态…")}</div>`;
  let d;
  try {
    d = await api("/api/duo/" + id);
  } catch (e) {
    const box = $("#result");
    if (!box) return;
    const owned = S.get("duo_owned", []);
    if (owned.some((x) => x.id === id)) {
      S.set("duo_owned", owned.filter((x) => x.id !== id));
      cloudPush();
    }
    box.innerHTML = `<div class="error-note">😢 ${esc(e.message)}（已为你清理失效记录）</div><button class="btn ghost" onclick="location.hash='#/duo'">返回双人模式重新发起</button>`;
    return;
  }
  if (!$("#result")) return;
  const owned = !forcePartnerView && S.get("duo_owned", []).some((x) => x.id === id);
  const topicTitle = d.topic_title || "吵架双视角调解";
  if (d.status === "done") { $("#result").innerHTML = renderDuo(d.report, d.mode, "duo_" + id); return; }
  if (owned) {
    const link = duoLink(id);
    $("#result").innerHTML = `<div class="card" style="text-align:center"><div style="font-size:44px">💌</div>
      <h3 style="justify-content:center">盲盒已封存，等TA写下心里话</h3>
      <p class="muted">主题：<b>${esc(topicTitle)}</b><br/>TA打开链接时看不到你写的内容，双方写完自动同时揭晓报告（页面每 8 秒自动检测一次状态）。</p>
      <div class="link-box">${esc(link)}</div>
      <button class="btn" onclick="copyDuo('${esc(link)}','${esc(topicTitle)}')">复制微信邀请话术与链接</button>
      <button class="btn ghost" onclick="pageDuoDetail('${id}')">🔄 立即刷新状态</button>
      <button class="btn ghost" style="margin-top:10px;border-style:dashed" onclick="pageDuoDetail('${id}', true)">📱 TA就在身边 / 切换为受邀方视角直接填写</button></div>`;
    window._duoPollTimer = setInterval(async () => {
      try {
        const chk = await api("/api/duo/" + id);
        if (chk.status === "done" && $("#result")) {
          clearInterval(window._duoPollTimer); window._duoPollTimer = null;
          toast("🎉 TA 已完成填写，双人报告已揭晓！");
          $("#result").innerHTML = renderDuo(chk.report, chk.mode, "duo_" + id);
        }
      } catch {}
    }, 8000);
  } else {
    $("#result").innerHTML = `<div class="card"><div style="text-align:center;font-size:44px">💌</div>
      <h3 style="justify-content:center">「${esc(d.a_name)}」邀你开启双人盲盒：${esc(topicTitle)}</h3>
      <p class="muted" style="text-align:center">TA已经封存了TA的心里话（你现在看不到，避免先入为主）。<br/>写下你的真实感受后，系统将公正生成你们两人共享的翻译报告。</p>
      <label class="lbl">你的真实感受与想法</label>
      <textarea id="b_story" maxlength="2000" style="min-height:150px" placeholder="${esc(d.topic_prompt || "说说你的真实感受与想法…")}"></textarea>
      <button class="btn" id="b_go">提交并同时揭晓双人报告</button>${privacyTip}</div><div id="b_res"></div>`;
    $("#b_go").onclick = async () => {
      const story = $("#b_story").value.trim();
      if (story.length < 8) return toast("再多写一点真实想法吧（至少 8 个字）");
      startSmartLoading($("#b_res"), "review");
      $("#b_go").disabled = true;
      try {
        const res = await api(`/api/duo/${id}/reply`, { story });
        stopSmartLoading();
        if (res.mode === "error") { $("#b_res").innerHTML = `<div class="error-note">😢 ${esc(res.error)}</div>`; $("#b_go").disabled = false; return; }
        if (res.mode === "safety") { $("#b_res").innerHTML = safetyHtml(res.result); return; }
        $("#result").innerHTML = renderDuo(res.result, res.mode, "duo_" + id);
        saveHistory("duo", `${topicTitle}：${story}`, { story }, res.result, res.mode);
      } catch (e) { stopSmartLoading(); $("#b_res").innerHTML = `<div class="error-note">😢 ${esc(e.message)}</div>`; $("#b_go").disabled = false; }
    };
  }
}
function copyDuo(link, topicTitle) {
  copyText(`我刚在「${topicTitle || "双人盲盒"}」封存了一段心里话，你也点开写下你的感受吧（写完前互相看不到哦）💌 ${link}`);
  track("duo_link_copy");
}

function renderDuo(r, mode, hid) {
  window._duoCache = window._duoCache || {}; window._duoCache[hid] = r;
  const ratio = r.ratio || {};
  return `${demoNote(mode)}
    <div class="bubble">${esc(r.comfort)}</div>
    <div class="card"><h3>📌 核心交集</h3><p><b>${esc(r.summary)}</b></p>
      <div class="need-row" style="margin-top:10px"><div class="need me"><b>A 的视角</b>${esc(r.a_view)}</div><div class="need ta"><b>B 的视角</b>${esc(r.b_view)}</div></div></div>
    <div class="card"><h3>🔑 关键信息差与误会</h3><p>${esc(r.misunderstanding)}</p></div>
    <div class="card"><h3>💞 各自真正渴望的</h3><div class="need-row"><div class="need me"><b>A 需要</b>${esc(r.a_need)}</div><div class="need ta"><b>B 需要</b>${esc(r.b_need)}</div></div></div>
    <div class="highlight">${esc(r.unseen)}</div>
    <div class="card"><h3>💡 给 A 的建议</h3><ul class="avoid">${(r.for_a || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul><h3 style="margin-top:12px">💡 给 B 的建议</h3><ul class="avoid">${(r.for_b || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <div class="card"><h3>🤝 今晚一起做这件小事</h3><p>${esc(r.together)}</p></div>
    ${ratioHtml(ratio.a, ratio.b, "A", "B", ratio.note)}
    <div class="row"><button class="btn ghost" onclick="shareCard('${hid}')">📤 生成纪念分享卡</button></div>
    ${feedbackHtml(hid, "duo")}`;
}

// ---------------- 💔 关系去留冷静评估（反挽回黑产 · 敢劝止损版） ----------------
const RECONCILE_DEMOS = [
  {
    tag: "⚡ 示例1：假性赌气冷战（测破冰方案）",
    who: "TA先提的", dur: "3天内", cntc: "很冷淡", chs: "稍微解释过", ref: "没明确拒绝",
    story: "谈了一年多平时感情挺好，前天因为五一出行计划临时加班改期大吵了一架，TA在气头上说“每次我期待的事你都掉链子，这么累不如算了分开吧”。这三天微信没删，我解释了一次TA只回了个“我想静静”，还能看到TA昨晚听了我们常听的歌单。",
  },
  {
    tag: "🛑 示例2：拉黑且多次拒绝（测红线劝止损机制）",
    who: "TA先提的", dur: "1个月内", cntc: "已被删或拉黑", chs: "追问或发过小作文", ref: "明确拒绝过多次",
    story: "分开三周了，我前两周没忍住每天发长篇小作文道歉求和，去TA公司楼下等过一次。TA非常明确地跟我说已经彻底没感觉了、不要再打扰TA的生活，随后把我的微信和电话全部拉黑了。我现在还是很崩溃，想借朋友的手机或者换个小号再去挽回试试。",
  },
];

function pageReconcile() {
  $("#app").innerHTML = `${head("💔 关系去留冷静评估", "不卖“包复合”谎言 · 先辨真假赌气与止损红线")}
    <div class="card">
      <div class="sunshine-box" style="margin-top:0">
        🛡️ <b>反套路声明：</b>我们绝不像不良机构那样画饼制造焦虑。如果是假性赌气误会，帮你不卑微破冰；如果对方底线已破或明确拒绝，我们会直接劝你停手止损、保护自尊。
      </div>
      <div class="sub-lbl">✨ 一键填入对比案例（直观体验“给台阶” vs “亮红灯劝止损”）：</div>
      <div class="chips" id="rc_demos" style="margin-bottom:6px">${RECONCILE_DEMOS.map((d, i) => `<span class="chip" data-idx="${i}">${esc(d.tag)}</span>`).join("")}</div>
      <label class="lbl">危机起因与最近一次沟通经过</label>
      <textarea id="rc_story" maxlength="2000" style="min-height:140px" placeholder="如实写下发生了什么、最近一次对话怎么说的，以及你现在最纠结的点……"></textarea>
      <div class="counter"><span id="rc_cnt">0</span>/2000</div>
      <label class="lbl">谁先提出分开 / 冷战？</label>
      ${chipsHtml("rc_who", ["我先提的", "TA先提的", "共同冷战/互相提出"])}
      <label class="lbl">持续了多久？</label>
      ${chipsHtml("rc_dur", ["3天内", "1周内", "1个月内", "1-3个月", "3个月以上"])}
      <label class="lbl">目前联系状态</label>
      ${chipsHtml("rc_cntc", ["还能正常聊", "很冷淡", "基本断联", "已被删或拉黑"])}
      <label class="lbl">近期有没有追问或发长篇小作文？</label>
      ${chipsHtml("rc_chs", ["完全没有", "稍微解释过", "追问或发过小作文"])}
      <label class="lbl">TA明确表达拒绝过几次？</label>
      ${chipsHtml("rc_ref", ["没明确拒绝", "拒绝过1次", "明确拒绝过多次"])}
      ${profileHint()}
      <button class="btn" id="rc_go">开始客观冷静评估</button>
      ${privacyTip}
    </div>
    <div id="result"></div>`;
  const ta = $("#rc_story");
  ta.oninput = () => { $("#rc_cnt").textContent = ta.value.length; };
  $("#rc_demos").onclick = (e) => {
    const c = e.target.closest(".chip[data-idx]"); if (!c) return;
    const d = RECONCILE_DEMOS[Number(c.dataset.idx)];
    ta.value = d.story; $("#rc_cnt").textContent = ta.value.length;
    const pick = (g, val) => $$(`.chip[data-g="${g}"]`).forEach((x) => x.classList.toggle("on", x.dataset.v === val));
    pick("rc_who", d.who); pick("rc_dur", d.dur); pick("rc_cntc", d.cntc); pick("rc_chs", d.chs); pick("rc_ref", d.ref);
    toast("已填入案例与问诊标签，滑到底部点「开始客观冷静评估」即可 ✨");
  };
  $("#rc_go").onclick = () => {
    const story = ta.value.trim();
    if (story.length < 15) return toast("再多写一点背景细节吧（至少 15 个字）");
    runAnalyze("reconcile", {
      story,
      who: getChips("rc_who")[0] || "",
      duration: getChips("rc_dur")[0] || "",
      contact: getChips("rc_cntc")[0] || "",
      chased: getChips("rc_chs")[0] || "",
      refused: getChips("rc_ref")[0] || "",
      profile: profileText(),
    }, story, $("#result"), renderReconcile);
  };
}

function renderReconcile(r, mode, hid) {
  const stop = !!r.boundary_stop;
  const sig = r.signals || {};
  return `${demoNote(mode)}${traitsHtml(r.used_traits)}
    <div class="bubble">${esc(r.comfort)}</div>
    <div class="card"><h3>🩺 清醒局势诊断</h3>
      <div class="chips" style="margin-bottom:10px">
        <span class="chip on">${esc(r.breakup_type || "危机类型")}</span>
        <span class="chip on">建议方向：${esc(r.feasibility || "先降压观察")}</span>
      </div>
      <p>${esc(r.diagnosis)}</p>
      ${(r.root_causes || []).map((c) => `<div class="item"><b>· ${esc(c.point)}</b><p>${esc(c.explain)}</p></div>`).join("")}
    </div>
    ${stop ? `<div class="safety"><h3>🛑 红线止损提醒：请立刻停手，保护自尊</h3><p style="line-height:1.7;font-size:14.5px">对方已给出非常明确的拒绝边界。此时任何教你“继续去哄、去感动对方”的建议都是在消耗你。接下来 14 天，请把全部力气收回到自己身上。</p></div>` : ""}
    <div class="card"><h3>🚫 此刻千万别踩的 3 个雷</h3><ul class="avoid">${(r.dont_do || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <div class="card"><h3>🗓️ ${esc(r.stage_title || "14天稳住节奏计划")}</h3>
      <div class="plan">${(r.plan || []).map((p) => `<div class="step"><b>${esc(p.day)}</b><p>${esc(p.action)}</p></div>`).join("")}</div>
    </div>
    ${!stop && r.closing_script ? `<div class="card"><h3>🕊️ 体面降压话术（不卑微、留余地）</h3>${replyBox(r.closing_script, "卸掉双方紧绷情绪，守住自尊")}</div>` : ""}
    ${!stop && r.icebreakers?.length ? `<div class="card"><h3>💬 低压力破冰消息（降温稳住后再发）</h3>${r.icebreakers.map((x) => replyBox(x.text, "", x.scene)).join("")}</div>` : ""}
    ${(sig.warm || sig.cool) ? `<div class="card"><h3>📡 后续客观信号标尺</h3><div class="need-row"><div class="need me"><b>情绪缓和信号</b>${esc(sig.warm || "")}</div><div class="need ta"><b>仍需退后信号</b>${esc(sig.cool || "")}</div></div></div>` : ""}
    <div class="card" style="background:linear-gradient(135deg,#fff,#f3eeff)">
      <h3>🧭 怕半夜情绪反扑破功？开启 14 天止损与体面陪跑</h3>
      <p class="muted">包含：实时稳住计时器 + 凌晨防手贱冷静室 + TA每有新动静手把手定制下一步（该破冰教你怎么接，该放下陪你走出来）。</p>
      <button class="btn" onclick="openPledgeBeforeCoach('${hid}')">签署《不卑微约定》并开启 14 天陪跑</button>
    </div>
    <div class="row"><button class="btn ghost" onclick="shareCard('${hid}')">📤 生成清醒金句卡</button></div>
    ${feedbackHtml(hid, "reconcile")}`;
}

// ---------------- 🧭 14天情绪止损与体面沟通陪跑（含长按契约 + 计时器 + 防手贱急救） ----------------
const COACH_STAGES = ["止损降温", "自我重建", "体面破冰", "明朗/放下"];

function getCoaches() { return S.get("coaches", []); }
function saveCoaches(list) { S.set("coaches", list.slice(0, 15)); cloudPush(); }

function coachBanner() {
  const active = getCoaches().find((c) => c.status === "active");
  if (!active) return "";
  const stepNo = (active.logs?.length || 0) + 1;
  const stName = COACH_STAGES[(active.stage || 1) - 1] || "止损降温";
  return `<div class="banner" style="cursor:pointer;border-left-color:var(--pri)" onclick="location.hash='#/coach/${active.id}'">
    <b>🧭 进行中的 14 天陪跑 · 第 ${stepNo} 步（${stName}）</b>
    <p class="muted" style="margin:4px 0 0">当前行动：${esc(active.current?.title || "查看本步指导与冷静计时器")} ›</p>
  </div>`;
}

function openPledgeBeforeCoach(hid) {
  track("pledge_show");
  openModal(`<div class="pledge-card">
      <div style="font-size:38px">🧭</div>
      <h3 style="justify-content:center;margin-top:4px">《14 天体面与清醒约定》</h3>
      <p class="muted" style="text-align:left;margin-top:10px">
        在开启 14 天陪跑前，请先向自己许下 3 条承诺：<br/>
        1. <b>不发失控小作文</b>：半夜情绪上头时先按急救键或做沙盘推演，绝不卑微追问。<br/>
        2. <b>尊重真实边界</b>：若对方明确抗拒，把自尊放在第一位，不纠缠不讨好。<br/>
        3. <b>把重心拉回自己</b>：每次只走好眼前的 1 步，无论去留都不亏待自己。
      </p>
      <button class="pledge-btn" id="pl_btn"><div class="fill" id="pl_fill"></div><span id="pl_txt">👆 长按 1.5 秒盖章立约，开启陪跑</span></button>
    </div>
    <button class="btn ghost" onclick="closeModal()">我再想想</button>`, { center: true });

  const btn = $("#pl_btn"), fill = $("#pl_fill"), txt = $("#pl_txt");
  let timer = null, prog = 0;
  const start = (e) => {
    e.preventDefault();
    if (timer) return;
    timer = setInterval(() => {
      prog += 6;
      fill.style.width = Math.min(100, prog) + "%";
      if (prog >= 100) {
        clearInterval(timer); timer = null;
        txt.textContent = "✅ 已立约！正在进入第 1 步…";
        track("pledge_signed");
        setTimeout(() => { closeModal(); startCoachFrom(hid); }, 250);
      }
    }, 80);
  };
  const cancel = () => {
    if (timer && prog < 100) {
      clearInterval(timer); timer = null; prog = 0; fill.style.width = "0%";
    }
  };
  btn.addEventListener("mousedown", start);
  btn.addEventListener("touchstart", start, { passive: false });
  window.addEventListener("mouseup", cancel, { once: false });
  btn.addEventListener("mouseleave", cancel);
  btn.addEventListener("touchend", cancel);
}

function startCoachFrom(hid) {
  const it = S.get("history", []).find((h) => h.id === hid);
  if (!it?.result) return toast("找不到这条评估记录");
  const r = it.result;
  const firstPlan = (r.plan || [])[0] || {};
  const initStage = r.boundary_stop ? 4 : (r.stage_title?.includes("破冰") ? 3 : (r.stage_title?.includes("重建") ? 2 : 1));
  const id = "c" + Date.now().toString(36);
  const now = Date.now();
  const session = {
    id,
    created: now,
    steady_since: now,
    updated: now,
    title: (it.input || "14天止损与体面沟通陪跑").slice(0, 24),
    status: "active",
    stage: initStage,
    trend: r.boundary_stop ? "建议止损疗愈" : "持平",
    boundary_stop: !!r.boundary_stop,
    context: {
      story: it.payload?.story || it.input || "",
      breakup_type: r.breakup_type || "",
      diagnosis: r.diagnosis || "",
      root_causes: r.root_causes || [],
    },
    current: {
      used_traits: r.used_traits || [],
      comfort: r.comfort || "已为你开启 14 天陪跑，先稳住呼吸，我们只做好眼前的第 1 步。",
      read: r.diagnosis || "",
      title: r.boundary_stop ? "立刻停手，把能量收回自己" : (firstPlan.day ? `${firstPlan.day}：先稳住情绪节奏` : "第 1 步：按下冲动暂停键"),
      action: firstPlan.action || "先按评估建议稳住生活节奏，不冲动追发消息。",
      scripts: r.boundary_stop ? [] : (r.closing_script ? [{ style: "体面降压", text: r.closing_script, why: "不卑微、不施压，给彼此留出台阶" }] : []),
      dont_do: (r.dont_do || [])[0] || "严禁情绪上头连发小作文或追问对方态度。",
      next_checkin: "照做之后、TA 有新动静，或 48 小时后回来汇报获取第 2 步。",
    },
    logs: [],
  };
  const list = getCoaches();
  list.unshift(session);
  saveCoaches(list);
  track("coach_start");
  location.hash = "#/coach/" + id;
}

function fmtDuration(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${d} 天 ${String(h).padStart(2, "0")} 小时 ${String(m).padStart(2, "0")} 分 ${String(sec).padStart(2, "0")} 秒`;
}

function pageCoach(args) {
  if (window._streakTimer) { clearInterval(window._streakTimer); window._streakTimer = null; }
  const id = args[0];
  const list = getCoaches();
  if (!id) {
    $("#app").innerHTML = `${head("🧭 14天止损与体面陪跑", "不画饼包复合 · 守住节奏与自尊")}
      ${list.length ? list.map((c) => `<div class="list-item" onclick="location.hash='#/coach/${c.id}'">
        <div class="ico">${c.status === "active" ? "🧭" : "✅"}</div>
        <div class="c"><b>${c.status === "active" ? `进行中 · 第 ${(c.logs?.length || 0) + 1} 步` : "已完结"} · ${COACH_STAGES[(c.stage || 1) - 1]}</b>
        <p>${esc(c.title)} · ${fmtTime(c.updated)}</p></div>›</div>`).join("")
        : `<div class="empty"><div>🧭</div>还没有进行中的陪跑<br/>先做一次「关系去留冷静评估」即可立约开启</div>`}
      <button class="btn" onclick="location.hash='#/reconcile'">去做关系去留冷静评估</button>`;
    return;
  }
  const c = list.find((x) => x.id === id);
  if (!c) { location.hash = "#/coach"; return; }
  const stepNo = (c.logs?.length || 0) + 1;
  const st = Math.max(1, Math.min(4, Number(c.stage) || 1));
  const trendCls = c.trend === "回暖" ? "warm" : (c.trend === "偏冷" || c.trend === "建议止损疗愈" ? "cool" : "");
  const cur = c.current || {};
  const steadyBase = c.steady_since || c.created || Date.now();
  const updateTypes = ["TA回消息了", "TA一直没动静", "TA发了动态/找我了", "我照做了，下一步怎么做", "我没忍住联系了"];

  $("#app").innerHTML = `${head("🧭 14天止损与体面陪跑", `第 ${stepNo} 步 · ${c.status === "active" ? "进行中" : "已结束"}`)}
    ${c.status === "active" ? `<div class="streak-box">
      <div>
        <small>⏱️ 已稳住不发冲动小作文</small>
        <div class="streak-time" id="st_clock">${fmtDuration(Date.now() - steadyBase)}</div>
      </div>
      <button class="sos-btn" onclick="openSosModal()">🚨 手痒想找TA</button>
    </div>` : ""}

    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <b>14 天阶段进度</b>
        <span class="trend-tag ${trendCls}">局势：${esc(c.trend || "持平")}</span>
      </div>
      <div class="stages">
        ${COACH_STAGES.map((name, i) => `<div class="st ${i + 1 < st ? "done" : (i + 1 === st ? "on" : "")}"><b>${i + 1 < st ? "✓" : i + 1}</b>${name}</div>`).join("")}
      </div>
    </div>

    ${traitsHtml(cur.used_traits)}
    ${cur.comfort ? `<div class="bubble">${esc(cur.comfort)}</div>` : ""}

    <div class="card" style="border:2px solid var(--pri-soft)">
      <h3>🎯 第 ${stepNo} 步：${esc(cur.title || "当前行动")}</h3>
      ${cur.read ? `<p class="muted" style="margin-bottom:8px">👀 局势解读：${esc(cur.read)}</p>` : ""}
      <p><b>现在只做好这一件事：</b>${esc(cur.action)}</p>
      ${(() => {
        const slist = cur.scripts?.length ? cur.scripts : (cur.script ? [{ style: "得体话术", text: cur.script, why: cur.script_note || "不卑微不施压" }] : []);
        return slist.length
          ? `<div style="margin-top:10px"><div class="sub-lbl" style="margin-top:0">💬 推荐话术（可点「换人设/换几句」微调语气）：</div>${slist.map((s) => replyBox(s.text, s.why ? "💡 " + s.why : "", s.style || "得体话术", "陪跑体面沟通")).join("")}</div>`
          : `<p class="muted" style="margin-top:8px">🔇 这一步<b>最佳策略是留白，暂不主动发消息</b>。若憋了一肚子话想发，请点下方「沙盘推演」测后果。</p>`;
      })()}
      ${cur.dont_do ? `<p style="color:#d1491d;font-size:13.5px;margin-top:10px">🚫 <b>千万别做：</b>${esc(cur.dont_do)}</p>` : ""}
      ${cur.next_checkin ? `<p class="muted" style="margin-top:8px">⏰ 下次汇报时机：${esc(cur.next_checkin)}</p>` : ""}
      <button class="btn ghost" style="margin-top:10px" onclick="location.hash='#/sandbox'">📮 有话想发给TA？先丢进沙盘推演测踩雷率</button>
    </div>

    ${c.boundary_stop ? `<div class="safety"><h3>🛑 守住自尊边界</h3><p style="line-height:1.7;font-size:14px">目前对方拒绝态度明确。真正负责任的陪跑绝不骗你去卑微讨好，而是陪你体面停手、找回自己的光芒。</p></div>` : ""}

    ${c.status === "active" ? `<div class="card">
      <h3>📩 汇报最新进展，获取第 ${stepNo + 1} 步定制指导 ${isCoachUnlocked() ? `<span class="trend-tag warm" style="margin-left:auto">已解锁陪跑</span>` : `<span class="trend-tag" style="margin-left:auto">陪跑专项权益</span>`}</h3>
      <label class="lbl" style="margin-top:6px">最新发生了什么？</label>
      ${chipsHtml("co_type", updateTypes, ["TA回消息了"])}
      <label class="lbl">具体细节 / TA发来的原话</label>
      <textarea id="co_txt" maxlength="1000" placeholder="把TA回你的原话粘贴进来，或写下你照做之后的状态与纠结……"></textarea>
      <button class="btn" id="co_go">${isCoachUnlocked() ? "获取下一步手把手指导" : "🔓 解锁 14 天动态汇报陪跑（¥79 封顶）"}</button>
      <div id="co_res"></div>
    </div>` : `<div class="card" style="text-align:center"><p class="muted">本次陪跑已圆满结束，愿你清醒自在 💜</p><button class="btn ghost" onclick="reopenCoach('${c.id}')">重新恢复本次陪跑</button></div>`}

    ${c.logs?.length ? `<div class="card"><details class="more"><summary>📜 查看历史陪跑轨迹（${c.logs.length} 步）▾</summary>
      <div style="margin-top:10px">${[...c.logs].reverse().map((l) => `<div class="coach-log">
        <b>第 ${l.step} 步（${COACH_STAGES[(l.stage || 1) - 1]}）· ${fmtTime(l.time)}</b>
        <p class="muted">当时指导：${esc(l.action)}</p>
        <p>你的汇报【${esc(l.update_type)}】：${esc(l.update_text)}</p>
      </div>`).join("")}</div>
    </details></div>` : ""}

    ${c.status === "active" ? `<button class="btn ghost" onclick="finishCoach('${c.id}')">✅ 结束本次陪跑（沟通开了 / 决定体面放下）</button>` : ""}
    <div class="footer-note">阳光承诺：陪跑旨在帮你稳住节奏与自尊，不承诺包复合，绝无任何私域二次诱导收费。</div>`;

  if (c.status === "active") {
    window._streakTimer = setInterval(() => {
      const el = $("#st_clock");
      if (!el) { clearInterval(window._streakTimer); window._streakTimer = null; return; }
      el.textContent = fmtDuration(Date.now() - (c.steady_since || c.created));
    }, 1000);
  }

  const go = $("#co_go");
  if (go) {
    go.onclick = async () => {
      if (!isCoachUnlocked()) { showPaywall("coach"); return; }
      const update_type = getChips("co_type")[0] || "进展汇报";
      const update_text = $("#co_txt").value.trim();
      if (!update_text) return toast("写一下最新情况或粘贴TA的原话吧");
      go.disabled = true;
      $("#co_res").innerHTML = loadingHtml("正在结合你的全部前情记录与专属档案，推演下一步…");
      try {
        const res = await api("/api/analyze", {
          kind: "coach",
          payload: {
            context: c.context,
            stage: st,
            history: c.logs || [],
            update_type,
            update_text,
            profile: profileText(),
          },
        });
        if (res.mode === "error") { $("#co_res").innerHTML = `<div class="error-note">😢 ${esc(res.error)}</div>`; go.disabled = false; return; }
        if (res.mode === "safety") { $("#co_res").innerHTML = safetyHtml(res.result); go.disabled = false; return; }
        const r = res.result;
        c.logs = c.logs || [];
        c.logs.push({ step: stepNo, stage: st, time: Date.now(), action: cur.action || cur.title || "", update_type, update_text });
        if (update_type.includes("没忍住")) c.steady_since = Date.now(); // 无羞耻重置稳住计时器
        c.stage = Math.max(1, Math.min(4, Number(r.stage) || st));
        c.trend = r.trend || c.trend;
        c.boundary_stop = !!r.boundary_stop;
        c.updated = Date.now();
        c.current = {
          used_traits: r.used_traits || [],
          comfort: r.comfort || "",
          read: r.read || "",
          title: r.current_step_title || "下一步行动",
          action: r.current_action || "",
          scripts: r.boundary_stop ? [] : (r.scripts?.length ? r.scripts : []),
          dont_do: r.dont_do || "",
          next_checkin: r.next_checkin || "",
        };
        saveCoaches(list);
        track("coach_step", { step: stepNo + 1, stage: c.stage, trend: c.trend });
        toast(`已更新到第 ${stepNo + 1} 步 ✨`);
        pageCoach([id]);
      } catch (e) {
        if (e.isPaywall) { showPaywall("coach"); go.disabled = false; return; }
        $("#co_res").innerHTML = `<div class="error-note">😢 ${esc(e.message)}</div>`;
        go.disabled = false;
      }
    };
  }
}

function finishCoach(id) {
  openModal(`<h3>结束本次陪跑？</h3><p class="muted">无论是把话说开了，还是决定体面放下往前走，这段时间能稳住自己的你都很棒。</p>
    <button class="btn" onclick="setCoachStatus('${id}','done','和好了')">🥰 我们把话说开和好了</button>
    <button class="btn ghost" onclick="setCoachStatus('${id}','done','已放下')">🌿 我决定体面放下往前走了</button>
    <button class="btn ghost" onclick="closeModal()">先继续陪跑</button>`, { center: true });
}
function setCoachStatus(id, status, outcome) {
  const list = getCoaches();
  const c = list.find((x) => x.id === id);
  if (c) { c.status = status; c.outcome = outcome; c.updated = Date.now(); saveCoaches(list); }
  track("coach_finish", { outcome });
  closeModal();
  toast(outcome === "和好了" ? "恭喜你们听懂了彼此 🎉" : "为你骄傲，体面离开是为了遇到更对的人 🌿");
  pageCoach([id]);
}
function reopenCoach(id) {
  const list = getCoaches();
  const c = list.find((x) => x.id === id);
  if (c) { c.status = "active"; c.updated = Date.now(); saveCoaches(list); }
  pageCoach([id]);
}

// ---------------- 📤 分享卡片（含每日首次分享 +1 免费次数奖励） ----------------
function findResult(hid) {
  if (hid.startsWith("duo_")) return { kind: "duo", result: window._duoCache?.[hid] };
  return S.get("history", []).find((h) => h.id === hid);
}
async function shareCard(hid) {
  const it = findResult(hid);
  if (!it?.result) return toast("找不到这条结果");
  const draw = (showRatio) => {
    const url = drawCard(it.kind, it.result, showRatio);
    $("#card_img").src = url; $("#card_dl").href = url;
  };
  const canRatio = it.kind === "review" || it.kind === "duo";
  openModal(`<h3>📤 分享卡片（已自动抹除全部隐私）</h3><p class="muted">手机长按图片保存，电脑点下方下载。每天首次生成分享卡片可额外获赠 1 次免费额度。</p>
    <img id="card_img" class="card-img" alt="分享卡片" />
    ${canRatio ? `<label class="switch">在卡片上显示互动责任占比 <input type="checkbox" id="card_ratio" /></label>` : ""}
    <a id="card_dl" download="吵架翻译官.png"><button class="btn">保存高清卡片</button></a>
    <button class="btn ghost" onclick="closeModal()">关闭</button>`);
  draw(false);
  if (canRatio) $("#card_ratio").onchange = (e) => draw(e.target.checked);
  track("share_card", { kind: it.kind });
  try {
    const b = await api("/api/quota/share_bonus", {});
    if (b.granted) toast("🎉 分享福利：今日免费体验次数 +1！");
  } catch {}
}

function wrapText(ctx, text, x, y, maxW, lh, maxLines = 6) {
  let line = "", lines = [];
  for (const ch of String(text || "")) {
    if (ctx.measureText(line + ch).width > maxW && line) { lines.push(line); line = ch; } else line += ch;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) { lines = lines.slice(0, maxLines); lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + "…"; }
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lh));
  return y + lines.length * lh;
}
function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}

function drawCard(kind, r, showRatio) {
  const W = 750, H = 1100, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  const font = (s, w = "normal") => `${w} ${s}px "PingFang SC","Microsoft YaHei",sans-serif`;
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#7c5cff"); g.addColorStop(1, "#ff7eb3");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = .12; ctx.font = font(240); ctx.fillStyle = "#fff"; ctx.fillText("💬", 470, 320); ctx.globalAlpha = 1;
  ctx.fillStyle = "#fff"; ctx.font = font(30, "bold"); ctx.fillText("吵架翻译官 · 不站队，只翻译", 60, 86);
  roundRect(ctx, 40, 140, W - 80, 820, 36, "#fff");
  ctx.textBaseline = "top";

  if (kind === "translate") {
    ctx.fillStyle = "#7c5cff"; ctx.font = font(48, "bold"); ctx.fillText("一句话 · 两种理解", 90, 190);
    roundRect(ctx, 90, 290, W - 180, 230, 24, "#f3eeff");
    ctx.fillStyle = "#7a7391"; ctx.font = font(28); ctx.fillText("TA嘴上说：", 120, 320);
    ctx.fillStyle = "#2b2540"; ctx.font = font(40, "bold"); wrapText(ctx, `“${r.card?.original || ""}”`, 120, 370, W - 240, 56, 2);
    ctx.fillStyle = "#ff7eb3"; ctx.font = font(50); ctx.fillText("↓", W / 2 - 15, 540);
    roundRect(ctx, 90, 620, W - 180, 290, 24, "#fff0f6");
    ctx.fillStyle = "#7a7391"; ctx.font = font(28); ctx.fillText("潜台词其实是：", 120, 650);
    ctx.fillStyle = "#2b2540"; ctx.font = font(38, "bold"); wrapText(ctx, r.card?.translation || r.real_need || "", 120, 705, W - 240, 56, 3);
  } else {
    const card = r.card || {};
    ctx.fillStyle = "#7c5cff"; ctx.font = font(46, "bold"); wrapText(ctx, card.title || "一次关于在乎的错位", 90, 190, W - 180, 60, 2);
    ctx.fillStyle = "#2b2540"; ctx.font = font(38, "bold"); let y = wrapText(ctx, `“${card.line || ""}”`, 90, 330, W - 180, 58, 4);
    y += 40;
    roundRect(ctx, 90, y, W - 180, 230, 24, "#f3eeff");
    ctx.fillStyle = "#7a7391"; ctx.font = font(28); ctx.fillText(kind === "reconcile" ? "清醒局势诊断" : "各自没被看见的需求", 120, y + 30);
    ctx.fillStyle = "#2b2540"; ctx.font = font(32); wrapText(ctx, (kind === "reconcile" ? r.diagnosis : r.unseen) || "", 120, y + 80, W - 240, 48, 3);
    if (showRatio && r.ratio) {
      const a = Number(kind === "duo" ? r.ratio.a : r.ratio.me) || 50, b = 100 - a;
      const yy = y + 270, bw = W - 180;
      ctx.fillStyle = "#7a7391"; ctx.font = font(26); ctx.fillText("互动责任参考（不为输赢，只为看清）", 90, yy);
      roundRect(ctx, 90, yy + 46, bw * a / 100, 50, 0, "#7c5cff");
      roundRect(ctx, 90 + bw * a / 100, yy + 46, bw * b / 100, 50, 0, "#ff7eb3");
      ctx.fillStyle = "#fff"; ctx.font = font(26, "bold");
      ctx.fillText(`${kind === "duo" ? "A" : "我"} ${a}%`, 110, yy + 56); ctx.fillText(`${kind === "duo" ? "B" : "TA"} ${b}%`, 90 + bw * a / 100 + 20, yy + 56);
    }
  }
  ctx.fillStyle = "#fff"; ctx.font = font(30, "bold"); ctx.fillText("不站队 · 不画饼 · 帮你们听懂彼此", 60, 992);
  ctx.font = font(24); ctx.globalAlpha = .92; ctx.fillText("微信/小红书搜「吵架翻译官」免费测潜台词 →", 60, 1042); ctx.globalAlpha = 1;
  return c.toDataURL("image/png");
}

// ---------------- 📒 关系档案 + 📊 跨周期矛盾规律图谱 ----------------
function insightCardHtml() {
  const list = S.get("history", []);
  if (list.length < 2) return "";
  const saved = S.get("last_insight", null);
  return `<div class="card" style="background:linear-gradient(135deg,#fff,#f3eeff)">
    <h3>📊 跨周期矛盾规律图谱 <span class="trend-tag" style="margin-left:auto">已累计 ${list.length} 条记录</span></h3>
    <p class="muted">通用 AI 聊完就忘，而你的伴侣病历本可以从多次历史记录中提炼你们反复争吵的底层死循环与破局公约。</p>
    <div id="ins_box">${saved ? renderInsightInner(saved) : ""}</div>
    <button class="btn ghost" id="ins_btn" onclick="runInsight()">${saved ? "🔄 结合最新记录重新提炼规律" : "✨ 提炼我们关系的底层矛盾规律"}</button>
  </div>`;
}

function renderInsightInner(r) {
  return `<div style="margin-top:10px;border-top:1px dashed var(--line);padding-top:10px">
    <p><b>🔄 核心互动循环：${esc(r.core_pattern)}</b></p>
    <p class="muted">${esc(r.pattern_detail)}</p>
    <div class="sub-lbl" style="color:var(--text);font-weight:600">⚡ 高频导火索：</div>
    <ul class="avoid">${(r.high_freq_triggers || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    <p><b>👀 共同盲区：</b>${esc(r.blind_spot)}</p>
    <div class="sunshine-box">🤝 <b>专属相处公约建议：</b><br/>${(r.prescriptions || []).map((x, i) => `${i + 1}. ${esc(x)}`).join("<br/>")}</div>
  </div>`;
}

async function runInsight() {
  if (quotaLeft() <= 0 && !isVip()) { showPaywall("limit"); return; }
  const list = S.get("history", []);
  const box = $("#ins_box"), btn = $("#ins_btn");
  if (!box) return;
  if (btn) btn.disabled = true;
  box.innerHTML = loadingHtml("正在跨越多条历史记录提炼你们的专属相处规律…");
  try {
    const records = list.slice(0, 8).map((h) => ({
      kind_name: KIND_META[h.kind]?.name || h.kind,
      input: h.input || "",
      summary: h.result?.summary || h.result?.diagnosis || h.result?.real_need || "",
    }));
    const res = await api("/api/analyze", { kind: "insight", payload: { records, profile: profileText() } });
    if (res.mode === "error") { box.innerHTML = `<div class="error-note">${esc(res.error)}</div>`; return; }
    S.set("last_insight", res.result);
    box.innerHTML = renderInsightInner(res.result);
    if (btn) btn.textContent = "🔄 结合最新记录重新提炼规律";
  } catch (e) {
    if (e.isPaywall) { box.innerHTML = ""; showPaywall("limit"); return; }
    box.innerHTML = `<div class="error-note">${esc(e.message)}</div>`;
  } finally {
    if ($("#ins_btn")) $("#ins_btn").disabled = false;
  }
}

function pageProfile() {
  const p = S.get("profile", { enabled: true, personality: [] });
  $("#app").innerHTML = `${head("📒 伴侣关系档案", "专属关系病历本 · 越用越懂你们，拒绝套模板")}
    ${insightCardHtml()}
    <div class="card">
      <label class="lbl" style="margin-top:0">TA的称呼</label><input type="text" id="f_name" maxlength="12" value="${esc(p.name || "")}" placeholder="例如：宝宝 / 小李（无需写真名）" />
      <label class="lbl">TA的性格<em>可多选</em></label>${chipsHtml("f_pers", TARGET_OPTIONS.personality.items, p.personality || [], true)}
      <label class="lbl">依恋类型<em>不确定可不选</em></label>${chipsHtml("f_att", TARGET_OPTIONS.attachment.items, [p.attachment].filter(Boolean))}
      <p class="muted">安全型：情绪稳定坦诚；焦虑型：怕被冷落爱追问确认；回避型：压力大或冲突时本能退缩沉默。（科普参考，非医学诊断）</p>
      <label class="lbl">当前关系阶段</label>${chipsHtml("f_stage", TARGET_OPTIONS.stage.items, [p.stage].filter(Boolean))}
      <label class="lbl">TA喜欢什么 / 吃哪一套</label><input type="text" id="f_likes" maxlength="100" value="${esc(p.likes || "")}" placeholder="例如：吃软不吃硬、喜欢具体小行动、爱喝奶茶" />
      <label class="lbl">TA的沟通雷区<em>重要：沙盘推演与急救室会重点避雷</em></label><input type="text" id="f_mines" maxlength="100" value="${esc(p.mines || "")}" placeholder="例如：极度讨厌连环追问、讨厌翻旧账、烦长篇小作文" />
      <label class="lbl">过往核心矛盾 / 备注</label><textarea id="f_notes" maxlength="500" placeholder="例如：异地恋半年，之前常因为周末打游戏不回消息冷战">${esc(p.notes || "")}</textarea>
      <label class="switch">每次分析自动带入档案定制 <input type="checkbox" id="f_on" ${p.enabled !== false ? "checked" : ""} /></label>
      <button class="btn" id="f_save">保存专属档案</button>
      <div class="privacy-tip">🔒 <span>${SERVER.user ? "已开启云端加密同步，换设备登录自动恢复。" : "当前保存在本机浏览器，登录账号后可开启云端防丢同步。"}</span></div>
    </div>`;
  $("#f_save").onclick = () => {
    S.set("profile", {
      name: $("#f_name").value.trim(), personality: getChips("f_pers"), attachment: getChips("f_att")[0] || "",
      stage: getChips("f_stage")[0] || "", likes: $("#f_likes").value.trim(), mines: $("#f_mines").value.trim(),
      notes: $("#f_notes").value.trim(), enabled: $("#f_on").checked,
    });
    cloudPush();
    track("profile_save");
    toast("专属档案已保存 📒");
  };
}

// ---------------- 🕘 记录 ----------------
function pageHistory() {
  const list = S.get("history", []);
  $("#app").innerHTML = `${head("🕘 我的记录")}
    ${insightCardHtml()}
    ${list.length ? list.map((h) => `<div class="list-item" onclick="location.hash='#/view/${h.id}'"><div class="ico">${KIND_META[h.kind]?.ico || "📝"}</div><div class="c"><b>${KIND_META[h.kind]?.name || "分析"} · ${fmtTime(h.time)}</b><p>${esc(h.input)}</p></div>›</div>`).join("") + `<button class="btn ghost" onclick="clearHistory()">🗑️ 清空所有记录</button>`
      : `<div class="empty"><div>🕊️</div>还没有记录<br/>去首页体验潜台词翻译或沙盘推演吧</div>`}`;
}
function clearHistory() {
  openModal(`<h3>确定清空所有记录？</h3><p class="muted">清空后无法恢复。</p><button class="btn" onclick="S.del('history');S.del('last_insight');cloudPush();closeModal();pageHistory();toast('已清空')">确定清空</button><button class="btn ghost" onclick="closeModal()">取消</button>`, { center: true });
}
function pageView(args) {
  const it = S.get("history", []).find((h) => h.id === args[0]);
  if (!it) { location.hash = "#/history"; return; }
  const R = { translate: renderTranslate, review: renderReview, reply: renderReply, sandbox: renderSandbox, duo: renderDuo, reconcile: renderReconcile }[it.kind] || renderTranslate;
  $("#app").innerHTML = `${head(`${KIND_META[it.kind]?.ico || "📝"} ${KIND_META[it.kind]?.name || "记录详情"}`, fmtTime(it.time))}
    <div class="card"><h3>📝 当时输入的内容</h3><p class="muted" style="white-space:pre-wrap">${esc(it.input)}</p></div>
    <div id="result">${R(it.result, it.mode, it.kind === "duo" ? "duo_h" + it.id : it.id)}</div>`;
}

// ---------------- 👤 我的 ----------------
function pageMe() {
  const u = SERVER.user;
  const vip = isVip(), coachOk = isCoachUnlocked();
  $("#app").innerHTML = `${head("👤 我的")}
    <div class="card" style="background:linear-gradient(135deg,#7c5cff,#ff7eb3);color:#fff">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <h3 style="margin:0">${coachOk ? "👑 14天陪跑尊享会员" : (vip ? "👑 会员有效期内" : "普通体验用户")}</h3>
        <span class="acct-pill" onclick="${u ? "doLogout()" : "openAuthModal()"}">${u ? `${esc(u.phone)} · 退出` : "点击注册/登录"}</span>
      </div>
      <p style="opacity:.94;margin-top:8px">${u
        ? (vip ? `会员有效期至 ${fmtTime(u.vip_until)}${coachOk ? `（陪跑有效期至 ${fmtTime(u.coach_until)}）` : ""}` : `已开启云端防丢同步 · ${quotaBadgeText()}`)
        : `未登录（记录仅存本机） · ${quotaBadgeText()}`}</p>
      <div class="row" style="margin-top:12px">
        ${!u ? `<button class="btn" style="margin-top:0;background:#fff;color:var(--pri)" onclick="openAuthModal()">🔐 10秒注册防丢同步</button>` : ""}
        <button class="btn" style="margin-top:0;background:rgba(255,255,255,.22);color:#fff;box-shadow:none;border:1px solid rgba(255,255,255,.5)" onclick="showPaywall('me')">${coachOk ? "续费 / 兑换激活码" : "👑 升级会员 / 兑换码"}</button>
      </div>
    </div>

    <div class="card">
      <div class="menu-item" onclick="location.hash='#/coach'">🧭 我的 14 天止损与体面陪跑 <span>${getCoaches().length} 个 ›</span></div>
      <div class="menu-item" onclick="location.hash='#/sandbox'">📮 冲动消息沙盘推演 <span>防踩雷 ›</span></div>
      <div class="menu-item" onclick="openSosModal()">🚨 凌晨防手贱冷静室 <span>随时急救 ›</span></div>
      <div class="menu-item" onclick="location.hash='#/profile'">📒 伴侣关系档案 <span>专属定制 ›</span></div>
      <div class="menu-item" onclick="location.hash='#/history'">🕘 我的历史记录 <span>${S.get("history", []).length} 条 ›</span></div>
      <div class="menu-item" onclick="showPrivacy()">🔒 隐私与阳光退款说明 <span>›</span></div>
      <div class="menu-item" onclick="deleteAll()">🗑️ 一键彻底删除我的所有数据 <span>›</span></div>
    </div>

    <div class="card">
      <h3>🛠️ 创始人经营与测试后台</h3>
      <div class="menu-item" onclick="location.hash='#/stats'">📊 经营数据看板 & 激活码发卡/退款管理 <span>›</span></div>
      <div class="menu-item" onclick="demoFollowup()">💌 模拟触发"3天后和好回访"横幅 <span>›</span></div>
    </div>
    <div class="footer-note">吵架翻译官 V1.0 · 阳光商业版<br/>不站队 · 不画饼包复合 · 不教 PUA · 24h 不满意可退</div>`;
}

function demoFollowup() {
  const list = S.get("history", []);
  const it = list.find((h) => h.kind === "review");
  if (!it) return toast("先去做一次「吵架复盘」再来体验回访");
  it.time = Date.now() - 4 * 24 * 3600 * 1000; it.followup = null;
  S.set("history", list); location.hash = "#/";
}
function showPrivacy() {
  openModal(`<h3>🔒 隐私保护与阳光服务承诺</h3>
    <p class="muted">
      1. <b>绝不用于训练 AI</b>：你输入的所有对话仅用于当次实时分析。<br/>
      2. <b>敏感信息自动脱敏</b>：手机号、身份证号、微信号、银行卡号在发往大模型前自动正则打码。<br/>
      3. <b>随时彻底销毁</b>：你可在「我的」一键彻底清空本机与云端全部档案及记录。<br/>
      4. <b>反套路三不承诺</b>：不承诺包复合、绝不诱导加私域升单几千元课程、强绑定专属关系档案拒绝千篇一律。<br/>
      5. <b>24 小时后悔药保障</b>：购买任一会员/陪跑包后 24 小时内若觉得套模板无帮助，可凭订单号无理由申请全额退款。<br/>
      6. 本产品仅面向 18 周岁及以上成年人提供日常沟通参考，不替代医疗心理咨询。
    </p>
    <button class="btn" onclick="closeModal();onboarding()">我知道了</button>`, { closable: !!S.get("agreed") });
}
function deleteAll() {
  openModal(`<h3>彻底销毁所有数据？</h3><p class="muted">将同时清空本机浏览器及云端账号下的关系档案、记录和陪跑进度，不可恢复。</p>
    <button class="btn" onclick="confirmDeleteAll()">确定彻底删除</button>
    <button class="btn ghost" onclick="closeModal()">取消</button>`, { center: true });
}
async function confirmDeleteAll() {
  try { await api("/api/sync/clear", {}); } catch {}
  const keepToken = S.get("token");
  Object.keys(localStorage).filter((k) => k.startsWith("cjf_")).forEach((k) => localStorage.removeItem(k));
  if (keepToken) S.set("token", keepToken);
  S.set("agreed", Date.now());
  closeModal();
  toast("本机与云端业务数据已全部销毁");
  location.hash = "#/";
}

// ---------------- 💰 阳光三级收银台 & 激活码闭环 ----------------
function showPaywall(from) {
  track("paywall_show", { from });
  const isCoachScene = from === "coach";
  openModal(`<h3>${isCoachScene ? "🧭 解锁 14 天止损与体面沟通陪跑" : (from === "limit" ? "今日免费体验额度已用完 ✨" : "👑 升级会员 · 清醒沟通不踩雷")}</h3>
    <div class="sunshine-box">
      🛡️ <b>《反套路三不阳光承诺》</b><br/>
      · <b>不画饼</b>：客观讲真话，绝不吹嘘“包复合”，该止损直接劝停手<br/>
      · <b>不升单</b>：几十元透明封顶，绝无任何私域诱导几千元课程<br/>
      · <b>不套模板</b>：深度绑定你的专属伴侣档案，<b>24h 内觉得套话无理由全额退</b>
    </div>

    <div class="price ${!isCoachScene ? "" : ""}" onclick="selectPlan('week')">
      <div><b>7天冷静急救周卡</b><small>7天无限次翻译/复盘/人设 + 冲动沙盘推演 + 凌晨防手贱急救室</small></div>
      <div class="p">¥19.9</div>
    </div>
    <div class="price ${!isCoachScene ? "hot" : ""}" onclick="selectPlan('month')">
      <div><b>30天双人共享月卡</b><small>全站无限次 + 伴侣档案长期矛盾规律图谱 + 情侣双人盲盒无限玩</small></div>
      <div class="p">¥49.9<s>¥69</s></div>
    </div>
    <div class="price ${isCoachScene ? "hot" : ""}" onclick="selectPlan('coach')">
      <div><b>14天止损与体面陪跑包</b><small>含 14 天动态汇报手把手指导 + 稳住计时器 + 赠送 30 天全站会员</small></div>
      <div class="p">¥79<s>¥199</s></div>
    </div>

    <div style="margin-top:14px;padding-top:12px;border-top:1px dashed var(--line)">
      <div class="sub-lbl" style="margin-top:0;color:var(--text);font-weight:600">🔑 已有激活码？直接输入秒开通：</div>
      <div class="redeem-row">
        <input type="text" id="pw_code" placeholder="输入激活码（如 WK-XXXX-XXXX）" />
        <button class="btn" onclick="doRedeem($('#pw_code').value)">立即兑换</button>
      </div>
    </div>
    <button class="btn ghost" style="margin-top:12px" onclick="closeModal()">先看看别的</button>`);
}

function selectPlan(planKey) {
  track("pay_intent", { plan: planKey });
  const meta = {
    week: { name: "7天冷静急救周卡", price: "¥19.9" },
    month: { name: "30天双人共享月卡", price: "¥49.9" },
    coach: { name: "14天止损与体面沟通陪跑包", price: "¥79" },
  }[planKey];

  if (!SERVER.user) {
    openAuthModal(() => selectPlan(planKey), `购买/激活「${meta.name}」前，请先花 10 秒设置手机号账号，确保你的会员权益与陪跑记录云端永久防丢。`);
    return;
  }

  const buyHelp = SERVER.buy_url
    ? `<a href="${esc(SERVER.buy_url)}" target="_blank"><button class="btn">前往自动发卡收银台付款（${meta.price}）</button></a>`
    : `<div class="sunshine-box" style="margin-top:10px">✨ <b>商业内测邀约期：</b>当前采用邀请激活码制开通${SERVER.contact_wechat ? `（获取激活码请联系微信：<b>${esc(SERVER.contact_wechat)}</b>）` : ""}。<br/>若您持有<b>专属体验激活码 / 已购卡密</b>，请直接在下方粘贴一键激活全套权益。</div>`;

  openModal(`<h3>开通「${esc(meta.name)}」· ${meta.price}</h3>
    <p class="muted">当前绑定账号：<b>${esc(SERVER.user.phone)}</b>（支持多端同步与 24h 无理由退款保障）</p>
    ${buyHelp}
    <label class="lbl">粘贴获取到的激活码完成开通</label>
    <div class="redeem-row">
      <input type="text" id="buy_code" placeholder="粘贴激活码，一键秒开" />
      <button class="btn" onclick="doRedeem($('#buy_code').value)">激活权益</button>
    </div>
    <button class="btn ghost" onclick="showPaywall('back')">返回重选套餐</button>`, { center: true });
}

async function doRedeem(rawCode) {
  const code = (rawCode || "").trim();
  if (!code) return toast("请先输入激活码");
  if (!SERVER.user) {
    openAuthModal(() => doRedeem(code), "请先花 10 秒注册/登录账号，再兑换激活码，防止会员随浏览器缓存清除而丢失。");
    return;
  }
  try {
    const res = await api("/api/pay/redeem", { code });
    SERVER.user = res.user;
    if (res.quota) SERVER.quota = res.quota;
    closeModal();
    openModal(`<div style="text-align:center"><div style="font-size:48px">🎉</div>
      <h3 style="justify-content:center">已成功开通「${esc(res.plan_name)}」！</h3>
      <p class="muted">订单号：<code>${esc(res.order_id)}</code>（请截图留存，24h 内支持凭订单号无理由退款）<br/>会员有效期至：${fmtTime(res.user.vip_until)}</p>
      <button class="btn" onclick="closeModal();router()">开始使用</button></div>`, { center: true });
  } catch (e) {
    if (e.needLogin) { openAuthModal(() => doRedeem(code)); return; }
    toast(e.message);
  }
}

// ---------------- 📊 创始人经营数据看板 & 发卡/退款后台 ----------------
async function pageStats() {
  $("#app").innerHTML = `${head("📊 经营与验证数据看板", "核心转化漏斗 · 激活码发卡 · 阳光退款")}<div id="result">${loadingHtml("加载经营数据…")}</div>`;
  try {
    const s = await api("/api/stats");
    const box = $("#result");
    if (!box) return;
    const e = s.events || {};
    const n = (k) => e[k] || 0;
    const pct = (a, b) => (b ? Math.round((a / b) * 1000) / 10 + "%" : "—");
    box.innerHTML = `
      <div class="card"><h3>💰 商业化营收总览（冲刺 10 万净利进度）</h3><div class="stat">
        <div><b>¥${s.revenue_yuan ?? 0}</b><span>累计净实收流水</span></div>
        <div><b>${s.paid_orders ?? 0} 单</b><span>有效付费订单（退 ${s.refunded_orders ?? 0}）</span></div>
        <div><b>${s.users_total ?? 0} 人</b><span>云端注册用户数</span></div>
        <div><b>${pct(n("pay_intent"), n("paywall_show"))}</b><span>收银台点击购买率</span></div>
      </div></div>
      <div class="card"><h3>📈 功能活跃与裂变漏斗</h3><div class="stat">
        <div><b>${n("analyze")}</b><span>AI 核心分析次数</span></div>
        <div><b>${n("duo_create")} / ${n("duo_complete")}</b><span>双人盲盒发起 / 完成</span></div>
        <div><b>${n("share_card")}</b><span>生成获客分享卡片</span></div>
        <div><b>${n("pledge_signed")} / ${n("coach_start")}</b><span>立约盖章 / 开启陪跑</span></div>
      </div></div>
      <div class="card"><h3>👍 口碑与质量生命线</h3><div class="stat">
        <div><b>${s.useful_rate === null ? "—" : s.useful_rate + "%"}</b><span>建议有用率（生死线 ≥75%）</span></div>
        <div><b>${s.feedback_total}</b><span>真实评价总数</span></div>
      </div>
        <p class="muted">3天后和好回访：${Object.entries(s.followup || {}).map(([k, v]) => `${k} ${v} 次`).join("，") || "暂无数据"} ｜ 安全红线触发：${n("safety_triggered")} 次</p>
      </div>

      <div class="card">
        <h3>🔑 创始人发卡与 24h 阳光退款管理</h3>
        <p class="muted">仅限项目负责人凭后台管理口令进入（支持批量签发卡密与订单一键退款）。</p>
        <div class="redeem-row">
          <input type="password" id="adm_key" placeholder="请输入管理员专属口令" value="${esc(S.get("adm_key", ""))}" />
          <button class="btn" onclick="loadAdminPanel()">验证进入</button>
        </div>
        <div id="adm_box"></div>
      </div>`;
    if (S.get("adm_key")) loadAdminPanel();
  } catch (err) {
    const box = $("#result");
    if (box) box.innerHTML = `<div class="error-note">${esc(err.message)}</div>`;
  }
}

async function loadAdminPanel() {
  const key = $("#adm_key")?.value.trim();
  if (!key) return toast("请输入管理口令");
  const box = $("#adm_box");
  try {
    const ov = await api("/api/admin/overview", { admin_key: key });
    S.set("adm_key", key);
    renderAdminBox(ov, key);
  } catch (e) {
    box.innerHTML = `<div class="error-note">${esc(e.message)}</div>`;
  }
}

function renderAdminBox(ov, key, newCodes = []) {
  const box = $("#adm_box");
  if (!box) return;
  box.innerHTML = `
    <div style="margin-top:12px;padding-top:12px;border-top:1px dashed var(--line)">
      <div class="sub-lbl" style="color:var(--text);font-weight:600">➕ 一键批量生成新激活码（每次 5 张）</div>
      <div class="chips">
        <span class="chip on" onclick="genCodes('week','${esc(key)}')">+ 生成 ¥19.9 周卡×5</span>
        <span class="chip on" onclick="genCodes('month','${esc(key)}')">+ 生成 ¥49.9 月卡×5</span>
        <span class="chip on" onclick="genCodes('coach','${esc(key)}')">+ 生成 ¥79 陪跑包×5</span>
      </div>
      ${newCodes.length ? `<div class="sunshine-box">✅ <b>刚生成的激活码（点击一键复制全部）：</b><br/><code>${esc(newCodes.join("  "))}</code><br/><button class="copy" style="margin-top:6px" data-copy="${esc(newCodes.join("\n"))}">复制这批卡密</button></div>` : ""}

      <div class="sub-lbl" style="color:var(--text);font-weight:600">📦 待售可用激活码库存（最近 ${ov.unused_codes?.length || 0} 张）</div>
      <div style="max-height:150px;overflow-y:auto;background:#faf8ff;padding:8px 10px;border-radius:12px;font-size:12.5px">
        ${(ov.unused_codes || []).map((c) => `<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px dashed var(--line)"><code>${esc(c.code)}</code><span>${esc(c.plan)} <button class="copy" style="padding:2px 8px" data-copy="${esc(c.code)}">复制</button></span></div>`).join("") || "暂无库存，请点上方生成"}
      </div>

      <div class="sub-lbl" style="color:var(--text);font-weight:600">🧾 最近订单与 24h 一键退款</div>
      <div style="max-height:180px;overflow-y:auto;font-size:12.5px">
        ${(ov.recent_orders || []).map((o) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px dashed var(--line)">
          <div><b>${esc(o.id)}</b> · ¥${o.amount_yuan} (${esc(o.plan)})<br/><span class="muted">用户#${o.user_id} · ${fmtTime(o.created_at)}</span></div>
          ${o.status === "paid" ? `<button class="copy" style="background:#ffeef0;color:#c3283d" onclick="adminRefund('${esc(o.id)}','${esc(key)}')">一键退款</button>` : `<span class="muted">已退款</span>`}
        </div>`).join("") || `<p class="muted">暂无成交订单</p>`}
      </div>
    </div>`;
}

async function genCodes(plan, key) {
  try {
    const res = await api("/api/admin/gen_codes", { admin_key: key, plan, count: 5 });
    toast("已生成 5 张新激活码 ✨");
    renderAdminBox(res.overview, key, res.codes);
  } catch (e) { toast(e.message); }
}

async function adminRefund(orderId, key) {
  try {
    const res = await api("/api/admin/refund", { admin_key: key, order_id: orderId });
    toast("已执行退款并回收对应会员权益");
    renderAdminBox(res.overview, key);
  } catch (e) { toast(e.message); }
}

// ---------------- 首次进入：成年与阳光隐私确认 ----------------
function onboarding() {
  if (S.get("agreed")) return;
  openModal(`<div style="text-align:center"><div style="font-size:48px">💬</div><h3 style="justify-content:center">欢迎来到吵架翻译官</h3></div>
    <p class="muted">在开始之前，请确认：</p>
    <p class="muted">
      ✅ 我已年满 18 周岁<br/>
      ✅ 我了解本产品坚持<b>不站队、不画饼包复合、不教 PUA 操控</b><br/>
      ✅ 我同意<a style="color:var(--pri);font-weight:600" onclick="showPrivacy()">《隐私保护与阳光服务说明》</a>：敏感信息自动打码，绝不用于训练 AI，支持随时彻底删除
    </p>
    <button class="btn" onclick="S.set('agreed',Date.now());closeModal();track('agree')">同意并开始体验</button>
    <p class="muted" style="text-align:center;font-size:12px;margin-top:10px">AI 分析仅供日常沟通参考，不替代专业心理咨询</p>`, { center: true, closable: false });
}

// ---------------- 路由 ----------------
const ROUTES = {
  "": pageHome,
  translate: pageTranslate,
  review: pageReview,
  reply: pageReply,
  sandbox: pageSandbox,
  duo: pageDuo,
  reconcile: pageReconcile,
  coach: pageCoach,
  profile: pageProfile,
  history: pageHistory,
  view: pageView,
  me: pageMe,
  stats: pageStats,
};
const TAB_OF = { "": "home", profile: "profile", history: "history", view: "history", me: "me", stats: "me" };

function router() {
  stopSmartLoading();
  if (window._streakTimer) { clearInterval(window._streakTimer); window._streakTimer = null; }
  if (window._duoPollTimer) { clearInterval(window._duoPollTimer); window._duoPollTimer = null; }
  const parts = location.hash.replace(/^#\/?/, "").split("/");
  const name = parts[0] || "";
  (ROUTES[name] || pageHome)(name === "review" ? "" : parts.slice(1));
  $$("#tabbar a").forEach((a) => a.classList.toggle("on", a.dataset.tab === (TAB_OF[name] || "")));
  window.scrollTo(0, 0);
  track("pv", { page: name || "home" });
}
window.addEventListener("hashchange", router);

(async function init() {
  await refreshStatus();
  if (SERVER.user) {
    try {
      const sy = await api("/api/sync");
      applyCloudData(sy.data);
    } catch {}
  }
  router();
  onboarding();
})();
