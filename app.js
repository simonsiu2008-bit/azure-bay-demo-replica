const PHOTOS = [
  "./assets/pool.jpg",
  "./assets/villa.jpg",
  "./assets/dining.jpg",
  "./assets/spa.jpg",
];

const ICONS = [
  "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
  "M3 5h18v16H3ZM3 10h18M8 3v4m8-4v4M8 15l3 3 5-5",
  "M5 7h14q2 0 2 2v10H3V9q0-2 2-2ZM9 7V4h6v3M7 7v12M17 7v12M6 19v2m12-2v2",
  "M2 18h20M4 16a8 8 0 0 1 16 0ZM12 8V5m-2 0h4M5 21h14",
  "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 1 1 16 0Z",
  "M4 17h16l-2-3V9a6 6 0 0 0-12 0v5ZM10 20q2 2 4 0M12 3V2",
  "M3 8h18v4H3ZM5 12v9h14v-9M12 8v13M12 8C1 8 7-3 12 8C17-3 23 8 12 8Z",
  "M3 14v-3a9 9 0 1 1 18 0v5q0 5-8 5M3 11h4v7H3ZM17 11h4v7h-4Z",
  "M3 17V11L6 5h12l3 6v6ZM3 11h18M6 14h2m8 0h2M5 17v3m14-3v3",
  "M4 3v7q3 4 6 0V3M7 3v18M19 21V3q-5 3-5 11h5",
  "M12 20Q1 20 2 9q10 1 10 11 0-10 10-11 1 11-10 11ZM7 10q0-4 5-8 5 4 5 8",
  "M2 20V7m0 10h20v-5H2m20 5v3M5 12V8h6v4m2 0V8h6v4",
  "M5 3h14v19l-4-2-3 2-3-2-4 2ZM9 8h6m-6 4h6m-6 4h3",
  "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h3v3h4v4M14 20h2M21 14v1",
  "M12 2v20M2 12h20M5 5l14 14M5 19 19 5M12 2l2 3m-2-3-2 3",
  "M3 6l6-3q3 6 6 0l6 3-2 6-3-1v10H8V11l-3 1Z",
  "M4 5h16v14H4ZM4 9h16M7 15h4",
  "M12 3a9 9 0 1 0 .01 0ZM12 7v6l4 2",
];

const ITEM_ICON = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 3, 16, 11, 4, 4, 16, 17, 0, 13, 10];

const STORE_KEY = "azure-bay-h5-v2";
const $ = (sel) => document.querySelector(sel);
const icon = (n) => `<svg viewBox="0 0 24 24"><path d="${ICONS[n] || ICONS[0]}"/></svg>`;
const itemIcon = (i) => icon(ITEM_ICON[i] ?? i);
const t = (s) => String(s).split("|")[state.lang] || String(s).split("|")[0];

const COPY = {
  tabs: ["首頁|首页|Home", "預訂|预订|Book", "行程|行程|Trips", "服務|服务|Service", "我的|我的|Mine"],
  pages: ["", "探索與預訂|探索与预订|Explore & book", "我的行程|我的行程|My itinerary", "賓客服務|宾客服务|Guest services", "會員中心|会员中心|Membership"],
  kickers: ["", "RESERVATIONS", "ITINERARY", "IN VILLA", "MEMBERSHIP"],
  items: [
    "首頁|首页|Home", "預訂|预订|Book", "行程|行程|Trips", "服務|服务|Service", "我的|我的|Mine",
    "通知中心|通知中心|Notifications", "會員禮遇|会员礼遇|Benefits", "私人管家|私人管家|Butler",
    "專車接送|专车接送|Transfers", "餐飲預約|餐饮预约|Dining", "水療預約|水疗预约|Spa",
    "別墅預訂|别墅预订|Villas", "我的帳單|我的账单|Bill", "會員碼|会员码|Member ID",
    "客房清潔|客房清洁|Cleaning", "洗衣服務|洗衣服务|Laundry", "客房送餐|客房送餐|In-room dining",
    "延遲退房|延迟退房|Late checkout", "用品補充|用品补充|Amenities", "入住偏好|入住偏好|Preferences",
    "個人資料|个人资料|Personal details", "同行人授權|同行人授权|Companions", "私隱設定|隐私设置|Privacy",
    "語言|语言|Language", "微信登入與會員綁定|微信登录与会员绑定|WeChat & VIP binding", "海灣瑜伽|海湾瑜伽|Bay yoga",
  ],
};

const OPTIONS = {
  7: ["請聯絡我|请联系我|Please call me", "協助安排行程|协助安排行程|Help with itinerary"],
  8: ["機場送機|机场送机|Airport drop-off", "機場接機|机场接机|Airport pickup", "口岸接送|口岸接送|Border transfer", "豪華專車|豪华专车|Limousine"],
  9: ["澄海軒 · 雙人晚餐|澄海轩 · 双人晚餐|Ocean Terrace · Dinner", "私人包房 · 4 人|私人包房 · 4 人|Private dining · 4"],
  10: ["雙人芳療 · 90 分鐘|双人芳疗 · 90 分钟|Couples spa · 90 min", "單人按摩 · 60 分鐘|单人按摩 · 60 分钟|Massage · 60 min"],
  11: ["海景別墅 · 2 人|海景别墅 · 2 人|Ocean villa · 2", "庭院別墅 · 4 人|庭院别墅 · 4 人|Garden villa · 4"],
  14: ["全面清潔|全面清洁|Full cleaning", "夜床服務|夜床服务|Turndown"],
  15: ["到房收衣|到房收衣|Collect laundry"],
  16: ["海鮮炒飯 · HK$168|海鲜炒饭 · HK$168|Seafood rice · HK$168", "凱撒沙律 · HK$98|凯撒沙拉 · HK$98|Caesar salad · HK$98"],
  17: ["14:00", "16:00"],
  18: ["浴巾 × 2|浴巾 × 2|Bath towels × 2", "飲用水 × 2|饮用水 × 2|Water × 2", "牙具 × 2|牙具 × 2|Dental kit × 2"],
  25: ["海灣瑜伽|海湾瑜伽|Bay yoga"],
};

const SETS = {
  19: ["枕頭|枕头|Pillow", "溫度|温度|Temperature", "飲食|饮食|Diet", "慶祝安排|庆祝安排|Celebrations"],
  20: ["稱呼|称呼|Name"],
  21: ["同行人|同行人|Guest", "授權範圍|授权范围|Access"],
  22: ["服務通知|服务通知|Notifications", "儲存入住偏好|保存入住偏好|Remember preferences"],
};

const DEFAULTS = {
  19: ["羽絨|羽绒|Down", "23°C", "清淡|清淡|Light meals", ""],
  20: ["陳先生|陈先生|Mr Chan"],
  21: ["Alex", "0"],
  22: ["1", "1"],
};

const BOOKABLE = [8, 9, 10, 11, 25];
const PHOTO_OF = { 9: 2, 11: 1, 10: 3 };

let timer = 0;
let state = loadState();

function todayParts() {
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 86400000);
  const fmt = (d) => `${d.getMonth() + 1}月${d.getDate()}日`;
  const en = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return {
    today: `${fmt(now)} · 今天|${fmt(now)} · 今天|${en(now)} · Today`,
    tomorrow: `${fmt(tomorrow)} · 明天|${fmt(tomorrow)} · 明天|${en(tomorrow)} · Tomorrow`,
    stay: `${String(now.getDate()).padStart(2, "0")} – ${String(tomorrow.getDate()).padStart(2, "0")} ${now.toLocaleString("en", { month: "short" }).toUpperCase()}`,
  };
}

function greeting() {
  const h = new Date().getHours();
  if (h < 11) return "早安|早安|Good morning";
  if (h < 13) return "午安|午安|Good afternoon";
  if (h < 18) return "下午好|下午好|Good afternoon";
  return "晚上好|晚上好|Good evening";
}

function guestName() {
  const saved = state.prefs[20]?.[0];
  const defaults = ["陳先生", "陈先生", "Mr Chan"];
  if (!saved || defaults.includes(saved)) return t("陳先生|陈先生|Mr Chan");
  return saved;
}

function roomName() {
  return t("海景別墅 08|海景别墅 08|Ocean Villa 08");
}

function seedOrders() {
  return [
    { i: 9, s: "澄海軒 · 雙人晚餐|澄海轩 · 双人晚餐|Ocean Terrace · Dinner", p: 2, t: "18:30", d: 0, pending: false },
    { i: 25, s: "海灣瑜伽|海湾瑜伽|Bay yoga", p: 0, t: "08:00", d: 1, pending: false },
    { i: 10, s: "雙人芳療|双人芳疗|Spa for two", p: 3, t: "10:30", d: 1, pending: false },
    { i: 11, s: "別墅退房|别墅退房|Villa checkout", p: 1, t: "12:00", d: 1, pending: false },
    { i: 8, s: "前往機場|前往机场|Airport transfer", p: 0, t: "12:30", d: 1, pending: false },
  ].map((row, idx) => ({ ...row, id: idx + 1, choice: 0, note: "" }));
}

function loadState() {
  const fallback = {
    lang: 1,
    page: 0,
    paid: false,
    read: false,
    bound: false,
    seq: 5,
    prefs: { 19: DEFAULTS[19].map((x) => tValue(x, 1)), 20: ["陈先生"], 21: ["Alex", "0"], 22: ["1", "1"] },
    orders: seedOrders(),
    logs: [],
  };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    return saved ? { ...fallback, ...saved, page: 0 } : fallback;
  } catch {
    return fallback;
  }
}

function tValue(s, lang) {
  return String(s).split("|")[lang] || String(s).split("|")[0];
}

function persist() {
  localStorage.setItem(STORE_KEY, JSON.stringify({
    lang: state.lang,
    paid: state.paid,
    read: state.read,
    bound: state.bound,
    seq: state.seq,
    prefs: state.prefs,
    orders: state.orders,
    logs: state.logs,
  }));
}

function sortedOrders() {
  return [...state.orders].sort((a, b) => a.d - b.d || a.t.localeCompare(b.t));
}

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  clearTimeout(toast._id);
  toast._id = setTimeout(() => { el.textContent = ""; }, 2300);
}

function headerBar() {
  return `<header>
    <div class="flex">${icon(10)}<b>${t("澄灣|澄湾|Azure")}</b><small>AZURE BAY</small></div>
    <div class="flex">
      <button onclick="openItem(23)">${["繁", "简", "EN"][state.lang]}</button>
      <button class="bell" onclick="openItem(5)">${icon(5)}${state.read ? "" : "<i></i>"}</button>
    </div>
  </header>`;
}

function line(i, label = t(COPY.items[i]), cmd = `openItem(${i})`) {
  return `<button class="line" onclick="${cmd}">${itemIcon(i)}<span class="grow">${label}</span><span class="arrow">›</span></button>`;
}

function grid(ids) {
  return `<article class="grid">${ids.map((i) => `<button onclick="openItem(${i})">${itemIcon(i)}${t(COPY.items[i])}</button>`).join("")}</article>`;
}

function sectionTitle(label, page) {
  return `<div class="row title"><h2>${t(label)}</h2>${page ? `<button class="gold" onclick="go(${page})">${t("查看全部|查看全部|View all")} ›</button>` : ""}</div>`;
}

function photoCard(n, i, title, desc) {
  return `<button class="photo" onclick="openItem(${i})" style="background-image:linear-gradient(transparent 18%, rgba(7,31,32,.74)),url('${PHOTOS[n]}')">
    <div><h2>${t(title)}</h2><small>${t(desc)}</small></div><span class="arrow">›</span>
  </button>`;
}

function nextCard(order) {
  if (!order) return "";
  const name = t(order.s).split(" · ")[0];
  const extra = t(order.s).split(" · ").slice(-1);
  const day = t(order.d ? "明天|明天|Tomorrow" : "今天|今天|Today");
  const status = t(order.pending ? "待確認|待确认|Pending" : "已確認|已确认|Confirmed");
  return `<article class="next"><button class="row" style="width:100%" onclick="detail(${order.id})">
    <img src="${PHOTOS[order.p]}" alt="">
    <div class="grow">
      <div class="gold">${t("下一段行程|下一段行程|Up next")} · ${day}</div>
      <h2>${order.t}　${name}</h2>
      <small>${extra} · <span class="${order.pending ? "status-wait" : "status-ok"}">${status}</span></small>
    </div>
    <span class="arrow">›</span>
  </button></article>`;
}

function renderHome(dates) {
  const next = sortedOrders()[0];
  return `<div class="hero">${headerBar()}
    <div>
      <h1>${t(greeting())}，${guestName()}</h1>
      <div class="row">
        <small>${roomName()}　·　${dates.stay}</small>
        <button class="pill" onclick="openItem(13)">♢ ${t("鉑金會員|铂金会员|Platinum")} ›</button>
      </div>
    </div>
  </div>
  <section>
    ${nextCard(next)}
    <div class="pair">
      <button onclick="openItem(6)"><div class="row">${itemIcon(6)}<span class="arrow">›</span></div><b>${t(COPY.items[6])}</b><span>${t("3 項可用 · 8,680 分|3 项可用 · 8,680 分|3 available · 8,680 pts")}</span></button>
      <button onclick="openItem(7)"><div class="row">${itemIcon(7)}<span class="arrow">›</span></div><b>${t(COPY.items[7])}</b><span>Clara · ${t("在線聯絡|在线联系|Online")}</span></button>
    </div>
    ${sectionTitle("常用服務|常用服务|Quick services", 3)}
    ${grid([11, 9, 10, 8, 16, 14, 18, 12])}
    ${sectionTitle("澄灣精選|澄湾精选|Highlights", 1)}
    ${photoCard(3, 10, "靜海水療|静海水疗|Stillwater Spa", "90 min · SPA")}
  </section>`;
}

function renderBook() {
  return `${headerBar()}<section>
    <em>RESERVATIONS</em><h1>${t(COPY.pages[1])}</h1>
    ${photoCard(1, 11, "海景泳池別墅|海景泳池别墅|Ocean pool villas", "私人泳池 · 2 至 4 人|私人泳池 · 2 至 4 人|Private pool · 2–4 guests")}
    ${photoCard(2, 9, "澄海軒|澄海轩|Ocean Terrace", "海景餐席 · 私人包房|海景餐席 · 私人包房|Dining · Private rooms")}
    ${photoCard(3, 10, "靜海水療|静海水疗|Stillwater Spa", "精油芳療 · 雙人療程|精油芳疗 · 双人疗程|Aromatherapy · Couples")}
    <article>${line(8)}${line(25)}</article>
  </section>`;
}

function renderTrips(dates) {
  const groups = [0, 1].map((day) => {
    const list = sortedOrders().filter((o) => o.d === day);
    const body = list.length
      ? list.map((o) => `<div class="event"><div class="time">${o.t}</div><article>
          <button class="row" style="width:100%" onclick="detail(${o.id})">
            <img class="thumb" src="${PHOTOS[o.p]}" alt="">
            <div class="grow"><h3>${t(o.s)}</h3><small class="${o.pending ? "status-wait" : "status-ok"}">${t(o.pending ? "待確認|待确认|Pending" : "已確認|已确认|Confirmed")}</small></div>
            <span class="arrow">›</span>
          </button></article></div>`).join("")
      : `<article class="empty">${t("這一天暫無安排|这一天暂无安排|No plans yet")}</article>`;
    return `${sectionTitle(day ? dates.tomorrow : dates.today)}${body}`;
  }).join("");
  return `${headerBar()}<section>
    <em>ITINERARY</em><h1>${t(COPY.pages[2])}</h1>
    <article class="row">${itemIcon(11)}<div class="grow">${roomName()}<br><small>${dates.stay} · ${t("入住中|入住中|Checked in")}</small></div>
    <button class="gold" onclick="openItem(19)">${t(COPY.items[19])} ›</button></article>
    ${groups}
    ${line(1, t(COPY.items[1]), "go(1)")}
  </section>`;
}

function renderService() {
  return `${headerBar()}<section>
    <em>IN VILLA</em><h1>${t(COPY.pages[3])}</h1>
    ${photoCard(1, 19, roomName(), "設定入住偏好|设置入住偏好|Set preferences")}
    <article>${line(7, `${t(COPY.items[7])} · Clara`)}</article>
    ${sectionTitle("住宿期間|住宿期间|During your stay")}
    ${grid([16, 14, 15, 18, 17, 8, 9, 10])}
    ${sectionTitle("住宿管理|住宿管理|Manage stay")}
    <article>${line(12)}${line(19)}${line(5)}</article>
  </section>`;
}

function renderMine() {
  return `${headerBar()}<section>
    <em>MEMBERSHIP</em><h1>${t(COPY.pages[4])}</h1>
    <article class="club">
      <div class="row"><em>AZURE BAY</em><small>♢ PLATINUM</small></div>
      <button class="row" style="width:100%" onclick="openItem(13)">
        <div class="grow"><h1>${guestName()}</h1><small>VIP　 8800　 0218</small></div>${itemIcon(13)}
      </button>
    </article>
    <article class="row">
      ${[["8,680", "積分|积分|Points"], ["2", "電子禮券|电子礼券|Vouchers"], ["3", "可用禮遇|可用礼遇|Benefits"]].map(([n, label]) =>
        `<button class="grow center" onclick="openItem(6)"><h2>${n}</h2><small>${t(label)}</small></button>`).join("")}
    </article>
    <article>${[12, 19, 20, 21, 22, 23, 24].map((i) => line(i)).join("")}</article>
  </section>`;
}

function render() {
  const dates = todayParts();
  const pages = [renderHome, () => renderBook(), () => renderTrips(dates), renderService, renderMine];
  $("#app").innerHTML = pages[state.page](dates) + `<footer class="page">AZURE BAY　·　DEMO</footer>`;
  $("#tabbar").innerHTML = COPY.tabs.map((label, i) =>
    `<button class="${state.page === i ? "on" : ""}" onclick="go(${i})">${icon(i)}${t(label)}</button>`).join("");
}

function go(page) {
  state.page = page;
  closeSheet();
  render();
  scrollTo(0, 0);
}

function closeSheet() {
  clearInterval(timer);
  $("#modal").innerHTML = "";
  document.body.style.overflow = "";
}

function sheet(title, body) {
  closeSheet();
  document.body.style.overflow = "hidden";
  $("#modal").innerHTML = `<div class="shade" onclick="if(event.target===this)closeSheet()">
    <aside>
      <div class="handle"></div>
      <div class="row"><h2>${title}</h2><button class="close" onclick="closeSheet()">×</button></div>
      ${body}
      <footer>${t("演示模式 · 不會提交真實請求|演示模式 · 不会提交真实请求|Demo only · No real requests")}</footer>
    </aside>
  </div>`;
}

function selectHtml(list, id, value) {
  return `<select id="${id}">${list.map((item, i) => `<option value="${i}" ${Number(value) === i ? "selected" : ""}>${t(item)}</option>`).join("")}</select>`;
}

function primary(label, cmd) {
  return `<button class="primary" onclick="${cmd}">${t(label)}</button>`;
}

function openItem(i, id) {
  const order = state.orders.find((item) => item.id === id);
  const dates = todayParts();
  let body = "";

  if (OPTIONS[i]) {
    const dated = BOOKABLE.includes(i);
    body = (i === 7 ? `<p>Clara　·　${roomName()}</p>` : dated ? "" : `<p>${roomName()}</p>`) + selectHtml(OPTIONS[i], "choice", order?.choice || 0);
    if (i === 11) body += `<p id="price"></p>`;
    if (dated) {
      body += selectHtml([dates.today, dates.tomorrow], "dateSel", order?.d ?? (i === 11 ? 1 : 0));
      body += `<input aria-label="Time" type="time" id="time" value="${order?.t || ({ 11: "15:00", 9: "19:00", 25: "17:00" }[i] || "16:00")}">`;
    }
    body += `<input id="note" maxlength="80" placeholder="${t("備註（選填）|备注（选填）|Notes (optional)")}" value="${order?.note || ""}">`;
    body += primary(id ? "儲存修改|保存修改|Save changes" : dated ? "提交預訂申請|提交预订申请|Request booking" : "發送請求|发送请求|Send request", `submitReq(${i},${id || 0})`);
  }

  if (i === 5) {
    state.read = true;
    persist();
    render();
    const seeded = [
      [9, "18:30 · ", "澄海軒 · 雙人晚餐|澄海轩 · 双人晚餐|Ocean Terrace · Dinner"],
      [8, "14:00 · ", "專車已抵達大堂|专车已抵达大堂|Car arrived at lobby"],
      [14, "13:20 · ", "客房清潔已完成|客房清洁已完成|Cleaning complete"],
    ];
    body = state.logs.map((msg) => line(5, t(msg), "closeSheet()")).join("")
      + seeded.map(([idx, time, msg]) => line(idx, time + t(msg), "go(2)")).join("");
  }

  if (i === 6) {
    body = `<h1>8,680 <small>PTS</small></h1>
      <p>${t("鉑金會員 · 2 張電子禮券|铂金会员 · 2 张电子礼券|Platinum · 2 vouchers")}</p>
      ${line(9, t("餐飲禮券 HK$200|餐饮礼券 HK$200|Dining HK$200"))}
      ${line(10, t("水療禮券 HK$300|水疗礼券 HK$300|Spa HK$300"))}
      ${line(17, t("免費延遲退房 · 視房況|免费延迟退房 · 视房况|Late checkout · Subject to availability"))}`;
  }

  if (i === 12) {
    body = `<p>${roomName()}　　 HK$ 6,800</p><hr>
      <h2>${t(state.paid ? "訂金已付|订金已付|Deposit paid" : "待付訂金|待付订金|Deposit due")}　HK$ 2,000</h2>
      ${state.paid ? "" : primary("微信支付（模擬）|微信支付（模拟）|WeChat Pay (demo)", "payDeposit()")}`;
  }

  if (i === 13) {
    body = `<div class="center"><canvas id="qr" width="186" height="186"></canvas>
      VIP 8800 0218 · PLATINUM<p id="count"></p>
      <p class="qr-note">${t("示意碼，無法核銷|示意码，无法核销|Sample only · Not redeemable")}</p></div>`;
  }

  if (SETS[i]) {
    body = SETS[i].map((label, k) => {
      const current = state.prefs[i]?.[k] ?? "";
      if (i === 22 || (i === 21 && k === 1)) {
        const opts = i === 21
          ? ["不授權|不授权|None", "查看行程|查看行程|View itinerary"]
          : ["關閉|关闭|Off", "開啟|开启|On"];
        return `<label>${t(label)}${selectHtml(opts, "f" + k, Number(current || 0))}</label>`;
      }
      return `<label>${t(label)}<input maxlength="50" id="f${k}" value="${current}"></label>`;
    }).join("") + primary("儲存|保存|Save", `saveSet(${i})`);
  }

  if (i === 23) {
    body = ["繁體中文", "简体中文", "English"].map((label, k) =>
      line(0, label + (k === state.lang ? " ✓" : ""), `setLang(${k})`)).join("");
  }

  if (i === 24) {
    body = `<p>VIP 8800 0218</p>${primary(
      state.bound ? "已綁定 ✓|已绑定 ✓|Linked ✓" : "微信快捷登入並綁定（模擬）|微信快捷登录并绑定（模拟）|Sign in & link (demo)",
      "bindWechat()"
    )}`;
  }

  sheet(t(COPY.items[i]), body);

  if (i === 11) {
    const choice = $("#choice");
    const syncPrice = () => {
      $("#price").textContent = `${t("一晚 · 待確認|一晚 · 待确认|One night · On request")}　HK$ ${["6,800", "9,800"][choice.value]}`;
    };
    choice.onchange = syncPrice;
    syncPrice();
  }

  if (i === 13) startQr();
}

function startQr() {
  let left = 0;
  const tick = () => {
    if (!left) {
      left = 30;
      const canvas = $("#qr");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, 186, 186);
      ctx.fillStyle = "#153f3b";
      for (let x = 3; x < 28; x += 1) {
        for (let y = 3; y < 28; y += 1) {
          if (Math.random() < 0.48) ctx.fillRect(x * 6, y * 6, 5, 5);
        }
      }
      [[18, 18], [126, 18], [18, 126]].forEach(([x, y]) => {
        ctx.fillRect(x, y, 42, 42);
        ctx.clearRect(x + 6, y + 6, 30, 30);
        ctx.fillRect(x + 12, y + 12, 18, 18);
      });
    }
    const count = $("#count");
    if (count) count.textContent = `${t("更新倒數|更新倒数|Refresh in")} ${left--}s`;
  };
  tick();
  timer = setInterval(tick, 1000);
}

function saveSet(i) {
  state.prefs[i] = SETS[i].map((_, k) => $(`#f${k}`).value);
  persist();
  done("已儲存|已保存|Saved");
}

function setLang(lang) {
  state.lang = lang;
  persist();
  go(state.page);
}

function payDeposit() {
  state.paid = true;
  persist();
  openItem(12);
  toast(t("訂金已模擬支付|订金已模拟支付|Deposit paid in demo"));
}

function bindWechat() {
  state.bound = true;
  persist();
  openItem(24);
}

function submitReq(i, id) {
  const choice = Number($("#choice").value);
  const label = OPTIONS[i][choice];
  const note = $("#note")?.value || "";
  if ($("#time")) {
    const time = $("#time").value;
    const day = Number($("#dateSel").value);
    if (!time || (!day && time < "15:00")) {
      $("#time").setCustomValidity(t("請選擇今天15時後或明天|请选择今天15时后或明天|Choose 15:00 or later today, or tomorrow"));
      $("#time").reportValidity();
      return;
    }
    $("#time").setCustomValidity("");
    state.orders = state.orders.filter((item) => item.id !== id);
    state.seq += 1;
    state.orders.push({
      i, s: label, p: PHOTO_OF[i] ?? 0, d: day, t: time, id: state.seq, pending: true, choice, note,
    });
    state.page = 2;
  }
  state.logs.unshift(label);
  state.read = false;
  persist();
  done("已提交 · 待確認|已提交 · 待确认|Request sent · Pending");
}

function detail(id) {
  const order = state.orders.find((item) => item.id === id);
  if (!order) return;
  const dates = todayParts();
  const canLate = order.i === 11 && !order.pending;
  sheet(t(order.s), `
    <p>${t(order.d ? dates.tomorrow : dates.today)} · ${order.t}</p>
    <p>${order.note || t("暫無備註|暂无备注|No notes")}</p>
    ${canLate
      ? primary("申請延遲退房|申请延迟退房|Request late checkout", "openItem(17)")
      : `${primary("修改預訂|修改预订|Modify", `openItem(${order.i},${id})`)}${line(1, t("取消預訂|取消预订|Cancel booking"), `cancelReq(${id})`)}`}
  `);
}

function cancelReq(id) {
  sheet(t("確認取消預訂？|确认取消预订？|Cancel this booking?"), primary("確認取消|确认取消|Confirm cancellation", `confirmCancel(${id})`));
}

function confirmCancel(id) {
  state.orders = state.orders.filter((item) => item.id !== id);
  persist();
  done("已取消|已取消|Cancelled");
}

function done(msg) {
  render();
  closeSheet();
  toast(t(msg));
}

render();
window.go = go;
window.openItem = openItem;
window.closeSheet = closeSheet;
window.submitReq = submitReq;
window.saveSet = saveSet;
window.setLang = setLang;
window.payDeposit = payDeposit;
window.bindWechat = bindWechat;
window.detail = detail;
window.cancelReq = cancelReq;
window.confirmCancel = confirmCancel;
