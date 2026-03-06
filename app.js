const markets = [
  ["S&P 500", 5112.44, 28.51, 0.56, "3.2B"],
  ["NASDAQ 100", 17990.23, -102.94, -0.57, "2.8B"],
  ["US 10Y", 4.21, 0.03, 0.72, "--"],
  ["EURUSD", 1.0842, -0.0016, -0.15, "1.1T"],
  ["WTI Crude", 79.18, 1.22, 1.56, "421M"],
  ["Gold", 2166.2, 9.7, 0.45, "277M"],
  ["BTCUSD", 64220, -880, -1.35, "28B"],
  ["Nikkei 225", 40122, 455, 1.15, "--"]
];

const news = [
  ["Macro", "Fed officials signal patience as inflation cools unevenly."],
  ["Rates", "Treasury auctions draw stronger foreign demand than expected."],
  ["Equities", "Mega-cap tech drags index breadth despite defensive bid."],
  ["Commodities", "Oil edges up as shipping disruptions persist in key routes."],
  ["FX", "Dollar steadies before payrolls; yen volatility remains elevated."],
  ["Credit", "High-grade spreads tighten, while HY issuance window narrows."]
];

const econEvents = [
  ["08:30", "US", "Initial Jobless Claims", "215K", "221K"],
  ["09:45", "EU", "S&P Global PMI Composite", "49.8", "49.2"],
  ["10:00", "US", "ISM Services", "52.2", "51.4"],
  ["14:00", "US", "FOMC Minutes", "-", "-"],
  ["22:00", "JP", "Household Spending YoY", "0.9%", "-2.5%"]
];

const portfolio = [
  { name: "Global Macro", pnl: 1245520, day: 0.88, exposure: "$185M" },
  { name: "US Equities L/S", pnl: -224120, day: -0.26, exposure: "$98M" },
  { name: "Credit Relative Value", pnl: 552330, day: 0.43, exposure: "$71M" },
  { name: "EM FX Carry", pnl: 123210, day: 0.12, exposure: "$39M" }
];

const commandMap = {
  N: "news",
  TOP: "news",
  WEI: "monitor",
  ECST: "econ",
  ECO: "econ",
  CHART: "charts",
  PORT: "portfolio",
  MSG: "messages",
  HELP: "messages"
};

const tabs = ["monitor", "news", "charts", "econ", "portfolio", "messages"];
const tabNav = document.getElementById("tabNav");
const hint = document.getElementById("commandHint");

function renderTabs() {
  tabs.forEach((tab) => {
    const button = document.createElement("button");
    button.textContent = tab.toUpperCase();
    button.dataset.target = tab;
    if (tab === "monitor") button.classList.add("active");
    button.addEventListener("click", () => setScreen(tab));
    tabNav.appendChild(button);
  });
}

function setScreen(id) {
  document.querySelectorAll(".screen-panel").forEach((s) => s.classList.remove("active"));
  document.getElementById(id)?.classList.add("active");
  document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("active", b.dataset.target === id));
  hint.textContent = `Loaded ${id.toUpperCase()} function.`;
}

function renderMarkets() {
  const tbody = document.getElementById("marketRows");
  markets.forEach((m) => {
    const [asset, last, chg, pct, vol] = m;
    const tr = document.createElement("tr");
    const cls = chg >= 0 ? "pos" : "neg";
    tr.innerHTML = `<td>${asset}</td><td>${last}</td><td class="${cls}">${chg}</td><td class="${cls}">${pct}%</td><td>${vol}</td>`;
    tbody.appendChild(tr);
  });

  const watchlist = document.getElementById("watchlist");
  markets.slice(0, 6).forEach(([asset, last, chg]) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${asset}</span><span class="${chg >= 0 ? "pos" : "neg"}">${last}</span>`;
    watchlist.appendChild(li);
  });
}

function renderNews() {
  const wrap = document.getElementById("newsFeed");
  news.forEach(([tag, headline], i) => {
    const item = document.createElement("article");
    item.className = "news-item";
    item.innerHTML = `<div class="tag">${tag} • ${new Date().toLocaleTimeString()}</div><div>${i + 1}. ${headline}</div>`;
    wrap.appendChild(item);
  });
}

function sparkline(points) {
  const width = 240;
  const height = 60;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const normalized = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - ((p - min) / (max - min || 1)) * height;
      return `${x},${y}`;
    })
    .join(" ");
  return `<svg class="sparkline" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><polyline fill="none" stroke="#00d4ff" stroke-width="2" points="${normalized}" /></svg>`;
}

function renderCharts() {
  const assets = ["SPX", "NDX", "DXY", "CL1", "XAU", "BTC"];
  const chartGrid = document.getElementById("chartGrid");
  assets.forEach((a) => {
    const points = Array.from({ length: 20 }, () => Math.random() * 100 + Math.random() * 25);
    const card = document.createElement("div");
    card.className = "chart-card";
    card.innerHTML = `<strong>${a}</strong>${sparkline(points)}`;
    chartGrid.appendChild(card);
  });
}

function renderEcon() {
  const tbody = document.getElementById("econRows");
  econEvents.forEach((e) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${e[0]}</td><td>${e[1]}</td><td>${e[2]}</td><td>${e[3]}</td><td>${e[4]}</td>`;
    tbody.appendChild(tr);
  });
}

function renderPortfolio() {
  const wrap = document.getElementById("portfolioGrid");
  portfolio.forEach((p) => {
    const div = document.createElement("div");
    div.className = "port-card";
    div.innerHTML = `<div>${p.name}</div><div>P&L YTD: <span class="${p.pnl >= 0 ? "pos" : "neg"}">$${p.pnl.toLocaleString()}</span></div><div>Day: <span class="${p.day >= 0 ? "pos" : "neg"}">${p.day}%</span></div><div>Gross Exposure: ${p.exposure}</div>`;
    wrap.appendChild(div);
  });
}

function bootMessaging() {
  const log = document.getElementById("messageLog");
  const form = document.getElementById("messageForm");
  const input = document.getElementById("messageInput");

  [
    "IB> Welcome. This is a simulated Bloomberg-style message channel.",
    "ANLST_JD> Run HELP for command assistance.",
    "TRDR_NY> Watching UST auction demand in rates panel."
  ].forEach((m) => {
    const div = document.createElement("div");
    div.textContent = m;
    log.appendChild(div);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!input.value.trim()) return;
    const div = document.createElement("div");
    div.textContent = `YOU> ${input.value.trim()}`;
    log.appendChild(div);
    input.value = "";
    log.scrollTop = log.scrollHeight;
  });
}

function bootCommandLine() {
  const input = document.getElementById("commandInput");
  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const cmd = input.value.trim().toUpperCase();
    const target = commandMap[cmd];
    if (target) {
      setScreen(target);
    } else {
      hint.textContent = `Unknown function '${cmd}'. Try HELP, N, WEI, ECST, PORT, MSG.`;
    }
    input.value = "";
  });
}

function bootHotkeys() {
  document.querySelectorAll(".quick-buttons button").forEach((b) => {
    b.addEventListener("click", () => setScreen(b.dataset.target));
  });
}

function bootClock() {
  const clock = document.getElementById("clock");
  setInterval(() => {
    clock.textContent = new Date().toLocaleTimeString("en-US", { hour12: false });
  }, 1000);
}

renderTabs();
renderMarkets();
renderNews();
renderCharts();
renderEcon();
renderPortfolio();
bootMessaging();
bootCommandLine();
bootHotkeys();
bootClock();
