import { useState, useEffect, useRef, useCallback } from "react";

const NAVY = "#0A1628";
const NAVY_LIGHT = "#0F1D32";
const NAVY_MID = "#162842";
const GOLD = "#C8A750";
const GOLD_LIGHT = "#DFC87E";
const GOLD_DIM = "#967D3C";
const GOLD_PALE = "rgba(200,167,80,0.07)";
const IVORY = "#F0ECE2";
const TEXT_MUTED = "#7B8FA8";
const TEXT_DIM = "#556B84";
const DIVIDER = "rgba(200,167,80,0.1)";
const GREEN = "#3A9E78";
const RED_SOFT = "#C45A5A";

const holdings = [
  { name: "JPMorgan", ticker: "JPM", sector: "금융", color: "#0A6338", marketCap: "$847.5B", rank: "14위", divGrowth5Y: "10.7%", divYield: "2.15%", consecutive: "14년 연속 증액", desc: "미국 최대 은행, 견고한 수익 구조" },
  { name: "ExxonMobil", ticker: "XOM", sector: "에너지", color: "#D71920", marketCap: "$636.6B", rank: "15위", divGrowth5Y: "3.3%", divYield: "3.28%", consecutive: "42년 연속 증액", desc: "에너지 메이저, 배당 귀족의 대명사" },
  { name: "Visa", ticker: "V", sector: "금융", color: "#1A1F71", marketCap: "$620.6B", rank: "16위", divGrowth5Y: "15.4%", divYield: "0.78%", consecutive: "16년 연속 증액", desc: "글로벌 결제 네트워크의 절대 강자" },
  { name: "J&J", ticker: "JNJ", sector: "헬스케어", color: "#CC0000", marketCap: "$548.8B", rank: "20위", divGrowth5Y: "5.3%", divYield: "3.05%", consecutive: "62년 연속 증액", desc: "62년 연속 배당 증액, 배당 킹" },
  { name: "Caterpillar", ticker: "CAT", sector: "산업", color: "#FFCD11", marketCap: "$415.3B", rank: "26위", divGrowth5Y: "8.0%", divYield: "1.52%", consecutive: "31년 연속 증액", desc: "세계 1위 건설장비, 인프라 수혜주" },
  { name: "Chevron", ticker: "CVX", sector: "에너지", color: "#0066B2", marketCap: "$379.9B", rank: "29위", divGrowth5Y: "6.1%", divYield: "3.85%", consecutive: "37년 연속 증액", desc: "에너지 배당 귀족, 37년 연속 증액" },
  { name: "P&G", ticker: "PG", sector: "소비재", color: "#003DA5", marketCap: "$343.1B", rank: "35위", divGrowth5Y: "6.0%", divYield: "2.35%", consecutive: "68년 연속 증액", desc: "소비재 황제, 68년 연속 배당 증액" },
  { name: "Coca-Cola", ticker: "KO", sector: "소비재", color: "#F40009", marketCap: "$339.0B", rank: "36위", divGrowth5Y: "4.8%", divYield: "2.92%", consecutive: "62년 연속 증액", desc: "워렌 버핏이 사랑한 배당 킹" },
  { name: "Home Depot", ticker: "HD", sector: "유통", color: "#F96302", marketCap: "$323.1B", rank: "39위", divGrowth5Y: "7.1%", divYield: "2.28%", consecutive: "15년 연속 증액", desc: "미국 주택 시장의 핵심 수혜주" },
  { name: "RTX", ticker: "RTX", sector: "방산", color: "#1B365D", marketCap: "$235.3B", rank: "60위", divGrowth5Y: "7.5%", divYield: "2.10%", consecutive: "31년 연속 증액", desc: "글로벌 방산·항공 기술 리더" },
  { name: "Chubb", ticker: "CB", sector: "보험", color: "#003366", marketCap: "$126.9B", rank: "160위", divGrowth5Y: "4.5%", divYield: "1.30%", consecutive: "31년 연속 증액", desc: "글로벌 보험 명가, 안정적 언더라이팅" },
  { name: "Waste Mgmt", ticker: "WM", sector: "서비스", color: "#00843D", marketCap: "$92.1B", rank: "253위", divGrowth5Y: "10.5%", divYield: "1.42%", consecutive: "21년 연속 증액", desc: "필수 인프라, 독보적 시장 지배력" },
  { name: "Moody's", ticker: "MCO", sector: "금융", color: "#003D6B", marketCap: "$80.7B", rank: "296위", divGrowth5Y: "10.6%", divYield: "0.82%", consecutive: "15년 연속 증액", desc: "글로벌 신용평가 독과점 지배력" },
  { name: "Hilton", ticker: "HLT", sector: "여행", color: "#104C8B", marketCap: "$74.1B", rank: "330위", divGrowth5Y: "10.1%", divYield: "0.45%", consecutive: "4년 연속 증액", desc: "글로벌 프리미엄 호텔 체인 리더" },
  { name: "Hershey", ticker: "HSY", sector: "소비재", color: "#512B1B", marketCap: "$37.0B", rank: "674위", divGrowth5Y: "12.6%", divYield: "2.48%", consecutive: "15년 연속 증액", desc: "미국 대표 소비재, 안정적 캐시카우" },
  { name: "ADM", ticker: "ADM", sector: "농업", color: "#2D5F2D", marketCap: "$36.3B", rank: "687위", divGrowth5Y: "8.2%", divYield: "2.85%", consecutive: "52년 연속 증액", desc: "글로벌 농업 밸류체인 핵심 기업" },
];

const avgDivYield = holdings.reduce((s, h) => s + parseFloat(h.divYield), 0) / holdings.length;

const philosophyData = [
  { num: "01", title: "재무 건전성", sub: "Financial Soundness", desc: "매년 안정적인 매출 성장과 견고한 재무 지표를 유지하는 기업만을 엄선합니다." },
  { num: "02", title: "주주 환원", sub: "Shareholder Returns", desc: "지속적인 배당 증액과 적극적인 자사주 매입 등 주주 친화 정책의 기업을 선별합니다." },
  { num: "03", title: "장기 성장", sub: "Long-term Growth", desc: "10년 이상 우상향 차트를 기록하며 실질적 기업가치가 상승하는 종목에 집중합니다." },
];

const insights = [
  { tag: "DEFENSIVE MOAT", title: "필수 서비스 기반의 경기 방어력", body: "Jcab 편입 종목들은 결제 시스템(Visa), 폐기물 처리(WM), 에너지(XOM·CVX), 식음료(KO·HSY) 등 경기 변동에 덜 민감한 필수재와 필수 서비스를 제공합니다. 이는 경제 침체기에도 안정적인 수요와 현금 흐름을 확보하는 핵심 요인입니다." },
  { tag: "PRICING POWER", title: "강력한 시장 지배력과 해자", body: "독점적이거나 과점적인 시장 지위를 통해 가격 결정력을 보유하며, 규제·기술·브랜드 충성도에 기반한 높은 진입 장벽을 구축하고 있습니다. 이는 꾸준한 이익 성장과 배당 확대를 가능하게 합니다." },
  { tag: "GLOBAL EXPANSION", title: "지속적인 혁신과 글로벌 확장", body: "전통 산업에 속하더라도 기술 혁신을 통해 효율성을 높이거나, 신흥 시장 진출 및 사업 다각화를 통해 새로운 성장 동력을 확보합니다. 이는 장기적 관점에서 고성장을 견인하는 핵심 요소입니다." },
];

function useSeeded(seed) {
  const ref = useRef(null);
  if (!ref.current) {
    let s = seed;
    const rand = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    const pts = 120;
    const jcab = [100], sp = [100];
    for (let i = 1; i <= pts; i++) {
      jcab.push(jcab[i-1] * (1 + 0.012 + Math.sin(i/8)*0.004 + (rand()-0.45)*0.013));
      sp.push(sp[i-1] * (1 + 0.008 + Math.sin(i/6)*0.007 + (rand()-0.48)*0.018));
    }
    const vPts = 60, jV = [], sV = [], labels = [];
    for (let i = 0; i < vPts; i++) {
      labels.push(`${2021+Math.floor(i/12)}.${String(i%12+1).padStart(2,"0")}`);
      jV.push(8 + Math.sin(i/4)*2.5 + (rand()-0.5)*2.5);
      sV.push(12 + Math.sin(i/3)*4 + (rand()-0.5)*4);
    }
    ref.current = { jcab, sp, jV, sV, labels };
  }
  return ref.current;
}

function CanvasChart({ data1, data2, color1, color2, height = 280, showArea = true, ySuffix = "", xLabels }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const w = container.clientWidth;
    const h = height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    ctx.scale(dpr, dpr);
    const all = [...data1, ...data2];
    const maxV = Math.max(...all), minV = Math.min(...all), range = maxV - minV || 1;
    const pad = { top: 20, right: 56, bottom: 34, left: 48 };
    const cw = w - pad.left - pad.right, ch = h - pad.top - pad.bottom;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i <= 5; i++) {
      const val = minV + (range * i / 5);
      const y = pad.top + ch - (i / 5) * ch;
      ctx.strokeStyle = "rgba(123,143,168,0.08)"; ctx.lineWidth = 0.5;
      ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(w - pad.right, y); ctx.stroke();
      ctx.font = "10px 'Source Sans 3',sans-serif"; ctx.fillStyle = TEXT_DIM; ctx.textAlign = "right";
      ctx.fillText(`${Math.round(val)}${ySuffix}`, pad.left - 6, y + 3);
    }
    if (xLabels) {
      const step = Math.max(1, Math.floor(xLabels.length / 5));
      for (let i = 0; i < xLabels.length; i += step) {
        const x = pad.left + (i / (xLabels.length - 1)) * cw;
        ctx.textAlign = "center"; ctx.font = "9px 'Source Sans 3',sans-serif"; ctx.fillStyle = TEXT_DIM;
        ctx.fillText(xLabels[i], x, h - pad.bottom + 12);
      }
    } else {
      for (let yr = 0; yr <= 10; yr += 2) {
        const x = pad.left + (yr / 10) * cw;
        ctx.textAlign = "center"; ctx.font = "9px 'Source Sans 3',sans-serif"; ctx.fillStyle = TEXT_DIM;
        ctx.fillText(`${2016+yr}`, x, h - pad.bottom + 12);
      }
    }
    function getXY(d, i) { return { x: pad.left + (i / (d.length - 1)) * cw, y: pad.top + ch - ((d[i] - minV) / range) * ch }; }
    if (showArea) {
      const g = ctx.createLinearGradient(0, pad.top, 0, pad.top + ch);
      g.addColorStop(0, color1 + "18"); g.addColorStop(1, color1 + "00");
      ctx.beginPath();
      data1.forEach((_, i) => { const p = getXY(data1, i); i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); });
      ctx.lineTo(pad.left + cw, pad.top + ch); ctx.lineTo(pad.left, pad.top + ch); ctx.closePath();
      ctx.fillStyle = g; ctx.fill();
    }
    function drawLine(d, c, lw) {
      ctx.beginPath(); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineJoin = "round";
      d.forEach((_, i) => { const p = getXY(d, i); i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); });
      ctx.stroke();
    }
    drawLine(data2, color2, 1.2);
    drawLine(data1, color1, 2);
    const e1 = getXY(data1, data1.length - 1), e2 = getXY(data2, data2.length - 1);
    ctx.beginPath(); ctx.arc(e1.x, e1.y, 3, 0, Math.PI * 2); ctx.fillStyle = color1; ctx.fill();
    ctx.beginPath(); ctx.arc(e2.x, e2.y, 2.5, 0, Math.PI * 2); ctx.fillStyle = color2; ctx.fill();
    ctx.font = "bold 10px 'Source Sans 3',sans-serif"; ctx.textAlign = "left";
    ctx.fillStyle = color1; ctx.fillText(`${Math.round(data1[data1.length-1])}${ySuffix}`, e1.x+5, e1.y+1);
    ctx.fillStyle = color2; ctx.fillText(`${Math.round(data2[data2.length-1])}${ySuffix}`, e2.x+5, e2.y+1);
  }, [data1, data2, color1, color2, height, showArea, ySuffix, xLabels]);
  useEffect(() => { draw(); window.addEventListener("resize", draw); return () => window.removeEventListener("resize", draw); }, [draw]);
  return <div ref={containerRef} style={{ position: "relative", width: "100%" }}><canvas ref={canvasRef} style={{ display: "block", width: "100%" }} /></div>;
}

function HoldingCard({ h }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ background: hovered ? NAVY_MID : NAVY_LIGHT, borderRadius: 14, overflow: "hidden", border: `1px solid ${hovered ? "rgba(200,167,80,0.35)" : DIVIDER}`, transition: "all 0.5s cubic-bezier(0.22,1,0.36,1)", transform: hovered ? "translateY(-8px)" : "translateY(0)", cursor: "pointer", boxShadow: hovered ? "0 20px 50px rgba(0,0,0,0.3)" : "none", position: "relative" }}>
      <div style={{ padding: "26px 22px", opacity: hovered ? 0 : 1, transform: hovered ? "translateY(-8px)" : "translateY(0)", transition: "all 0.35s ease", position: hovered ? "absolute" : "relative", inset: 0, pointerEvents: hovered ? "none" : "auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <div style={{ width: 42, height: 42, borderRadius: 10, background: `linear-gradient(135deg, ${h.color}15, ${h.color}30)`, border: `1px solid ${h.color}25`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Libre Baskerville',serif", fontSize: 13, fontWeight: 700, color: IVORY }}>{h.ticker.slice(0, 2)}</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: IVORY, fontFamily: "'Libre Baskerville',serif" }}>{h.name}</div>
            <div style={{ fontSize: 10, color: TEXT_DIM, letterSpacing: 1, fontFamily: "'Source Sans 3',sans-serif" }}>{h.ticker} · {h.sector}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
          <span style={{ padding: "2px 8px", borderRadius: 100, background: GOLD_PALE, fontSize: 10, color: GOLD_DIM }}>{h.rank}</span>
          <span style={{ padding: "2px 8px", borderRadius: 100, background: GOLD_PALE, fontSize: 10, color: GOLD_DIM }}>{h.marketCap}</span>
        </div>
        <p style={{ fontSize: 13, color: TEXT_MUTED, lineHeight: 1.6, fontFamily: "'Source Sans 3',sans-serif" }}>{h.desc}</p>
        <div style={{ position: "absolute", bottom: 16, right: 16, fontSize: 9, color: "rgba(200,167,80,0.2)", letterSpacing: 1 }}>HOVER →</div>
      </div>
      <div style={{ padding: "22px", opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(8px)", transition: "all 0.35s ease 0.05s", position: hovered ? "relative" : "absolute", inset: 0, pointerEvents: hovered ? "auto" : "none", minHeight: 210 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: GOLD, fontFamily: "'Libre Baskerville',serif" }}>{h.name}</span>
          <span style={{ fontSize: 10, color: TEXT_DIM }}>{h.ticker} · {h.marketCap}</span>
        </div>
        <div style={{ width: "100%", height: 1, background: `linear-gradient(to right, ${GOLD}40, transparent)`, marginBottom: 14 }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 18px" }}>
          {[
            { label: "배당 수익률", value: h.divYield, accent: true },
            { label: "시가총액 순위", value: h.rank },
            { label: "5Y 배당 성장률", value: h.divGrowth5Y, accent: true },
            { label: "시가총액", value: h.marketCap },
          ].map((item, i) => (
            <div key={i} style={{ padding: "6px 0", borderBottom: "1px solid rgba(123,143,168,0.06)" }}>
              <div style={{ fontSize: 9, color: TEXT_DIM, letterSpacing: 0.8, marginBottom: 2, textTransform: "uppercase", fontFamily: "'Source Sans 3',sans-serif" }}>{item.label}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: item.accent ? GOLD : IVORY, fontFamily: "'Libre Baskerville',serif" }}>{item.value}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, padding: "7px 10px", borderRadius: 7, background: "rgba(200,167,80,0.06)", border: `1px solid ${DIVIDER}`, fontSize: 11, color: GOLD_DIM, fontFamily: "'Source Sans 3',sans-serif", display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ color: GOLD }}>◆</span> {h.consecutive}
        </div>
      </div>
    </div>
  );
}

function DividendCalculator() {
  const [amount, setAmount] = useState(100000000);
  const [years, setYears] = useState(10);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const portfolioYield = avgDivYield / 100;
  const avgGrowthRate = holdings.reduce((s, h) => s + parseFloat(h.divGrowth5Y), 0) / holdings.length / 100;
  const weight = 1 / holdings.length;
  const annualDiv = amount * portfolioYield * Math.pow(1 + avgGrowthRate, years);
  const monthlyDiv = annualDiv / 12;
  let cumDiv = 0;
  for (let y = 1; y <= years; y++) cumDiv += amount * portfolioYield * Math.pow(1 + avgGrowthRate, y);
  const finalYieldOnCost = portfolioYield * Math.pow(1 + avgGrowthRate, years) * 100;
  const formatKRW = (v) => { if (v >= 100000000) return `${(v/100000000).toFixed(1)}억원`; if (v >= 10000) return `${Math.round(v/10000).toLocaleString()}만원`; return `${Math.round(v).toLocaleString()}원`; };
  const breakdown = holdings.map((h) => { const yld = parseFloat(h.divYield)/100; const gr = parseFloat(h.divGrowth5Y)/100; const invested = amount*weight; return { ...h, invested, annDiv: invested*yld*Math.pow(1+gr, years) }; }).sort((a,b) => b.annDiv - a.annDiv);

  return (
    <div>
      <div style={{ display: "flex", gap: 48, marginBottom: 36, flexWrap: "wrap" }}>
        {[
          { label: "투자 금액", min: 10000000, max: 1000000000, step: 10000000, value: amount, set: setAmount, display: formatKRW(amount) },
          { label: "투자 기간", min: 1, max: 30, step: 1, value: years, set: setYears, display: `${years}년` },
        ].map((s, i) => (
          <div key={i} style={{ flex: 1, minWidth: 220 }}>
            <label style={{ display: "block", fontSize: 10, color: TEXT_DIM, marginBottom: 10, letterSpacing: 1.5, textTransform: "uppercase", fontFamily: "'Source Sans 3',sans-serif" }}>{s.label}</label>
            <input type="range" min={s.min} max={s.max} step={s.step} value={s.value} onChange={(e) => s.set(Number(e.target.value))}
              style={{ width: "100%", appearance: "none", height: 3, borderRadius: 2, background: `linear-gradient(to right, ${GOLD} ${((s.value-s.min)/(s.max-s.min))*100}%, ${NAVY_MID} ${((s.value-s.min)/(s.max-s.min))*100}%)`, outline: "none", cursor: "pointer" }} />
            <div style={{ fontSize: 28, fontWeight: 400, color: IVORY, marginTop: 8, fontFamily: "'Libre Baskerville',serif" }}>{s.display}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 28 }}>
        {[
          { label: "월 예상 수령액", value: formatKRW(monthlyDiv), accent: true },
          { label: "연간 총 배당금", value: formatKRW(annualDiv), accent: true },
          { label: "누적 배당금 합계", value: formatKRW(cumDiv) },
          { label: "최종 배당 수익률", value: `${finalYieldOnCost.toFixed(2)}%` },
        ].map((item, i) => (
          <div key={i} style={{ background: NAVY_MID, borderRadius: 10, padding: "18px 16px", border: `1px solid ${DIVIDER}` }}>
            <div style={{ fontSize: 9, color: TEXT_DIM, marginBottom: 5, letterSpacing: 1, textTransform: "uppercase", fontFamily: "'Source Sans 3',sans-serif" }}>{item.label}</div>
            <div style={{ fontSize: 20, fontWeight: 400, color: item.accent ? GOLD : IVORY, fontFamily: "'Libre Baskerville',serif" }}>{item.value}</div>
          </div>
        ))}
      </div>
      <button onClick={() => setShowBreakdown(!showBreakdown)} style={{ background: "transparent", border: `1px solid ${DIVIDER}`, borderRadius: 8, padding: "10px 20px", color: GOLD_DIM, fontSize: 12, cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", letterSpacing: 1, transition: "all 0.3s", marginBottom: showBreakdown ? 20 : 0 }}>
        {showBreakdown ? "▲ 종목별 내역 접기" : "▼ 종목별 배당 내역 보기"}
      </button>
      {showBreakdown && (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr style={{ borderBottom: `1px solid rgba(200,167,80,0.15)` }}>
              {["종목","배당률","5Y 성장률","배분 금액",`${years}년차 연간 배당`].map((h,i) => (
                <th key={i} style={{ padding: "8px 12px", textAlign: i<1?"left":"right", color: TEXT_DIM, fontWeight: 500, fontSize: 10, letterSpacing: 1, fontFamily: "'Source Sans 3',sans-serif", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>{breakdown.map((r,i) => (
              <tr key={i} style={{ borderBottom: "1px solid rgba(123,143,168,0.05)" }}>
                <td style={{ padding: "8px 12px", fontSize: 13, color: IVORY, fontFamily: "'Libre Baskerville',serif" }}>{r.name} <span style={{ color: TEXT_DIM, fontSize: 10 }}>{r.ticker}</span></td>
                <td style={{ padding: "8px 12px", textAlign: "right", fontSize: 12, color: TEXT_MUTED }}>{r.divYield}</td>
                <td style={{ padding: "8px 12px", textAlign: "right", fontSize: 12, color: GOLD_DIM }}>{r.divGrowth5Y}</td>
                <td style={{ padding: "8px 12px", textAlign: "right", fontSize: 12, color: TEXT_MUTED }}>{formatKRW(r.invested)}</td>
                <td style={{ padding: "8px 12px", textAlign: "right", fontSize: 13, color: GOLD, fontWeight: 500, fontFamily: "'Libre Baskerville',serif" }}>{formatKRW(r.annDiv)}</td>
              </tr>
            ))}</tbody>
            <tfoot><tr style={{ borderTop: `1px solid rgba(200,167,80,0.2)` }}>
              <td style={{ padding: "10px 12px", fontSize: 12, color: GOLD_DIM, fontWeight: 600 }}>합계</td><td colSpan={3}></td>
              <td style={{ padding: "10px 12px", textAlign: "right", fontSize: 15, color: GOLD, fontWeight: 600, fontFamily: "'Libre Baskerville',serif" }}>{formatKRW(annualDiv)}</td>
            </tr></tfoot>
          </table>
        </div>
      )}
      <div style={{ marginTop: 20, padding: "12px 16px", borderRadius: 8, background: "rgba(200,167,80,0.04)", border: `1px solid ${DIVIDER}`, fontSize: 11, color: TEXT_DIM, lineHeight: 1.6 }}>
        <span style={{ color: GOLD_DIM, fontWeight: 500 }}>계산 기준</span> — 포트폴리오 평균 배당률 {avgDivYield.toFixed(2)}%, 평균 배당 성장률(5Y CAGR) {(avgGrowthRate*100).toFixed(1)}% 적용. 16개 종목 균등 배분 가정.
      </div>
    </div>
  );
}

function AnimatedNumber({ value, suffix = "" }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) { started.current = true; const t0 = performance.now();
        (function step(now) { const p = Math.min((now-t0)/1500,1); setDisplay(Math.round((1-Math.pow(1-p,3))*value)); if(p<1) requestAnimationFrame(step); })(t0);
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);
  return <span ref={ref}>{display}{suffix}</span>;
}

function SectionHeader({ tag, title, highlight, desc }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 52 }}>
      <div style={{ fontSize: 10, color: GOLD_DIM, letterSpacing: 4, marginBottom: 14, textTransform: "uppercase", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 500 }}>{tag}</div>
      <h2 style={{ fontFamily: "'Libre Baskerville',serif", fontSize: 36, fontWeight: 400, color: IVORY, lineHeight: 1.3 }}>{title} <span style={{ color: GOLD }}>{highlight}</span></h2>
      <div style={{ width: 32, height: 1.5, background: GOLD, margin: "18px auto 0", borderRadius: 1 }} />
      {desc && <p style={{ fontSize: 13, color: TEXT_MUTED, marginTop: 16, maxWidth: 460, margin: "16px auto 0", fontFamily: "'Source Sans 3',sans-serif", lineHeight: 1.7 }}>{desc}</p>}
    </div>
  );
}

export default function Home() {
  const [visible, setVisible] = useState(new Set());
  const [scrolled, setScrolled] = useState(false);
  const chartData = useSeeded(42);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setVisible((p) => new Set([...p, e.target.id])); });
    }, { threshold: 0.1 });
    document.querySelectorAll("[data-anim]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const vis = (id) => visible.has(id);
  const ss = (id) => ({ opacity: vis(id)?1:0, transform: vis(id)?"translateY(0)":"translateY(32px)", transition: "opacity 0.9s ease, transform 0.9s ease" });

  return (
    <div style={{ fontFamily: "'Source Sans 3',sans-serif", background: NAVY, color: IVORY, minHeight: "100vh", overflowX: "hidden" }}>
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Source+Sans+3:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <style jsx>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(40px) } to { opacity:1; transform:translateY(0) } }
        @keyframes shimmer { 0% { background-position:-200% center } 100% { background-position:200% center } }
        @keyframes pulse { 0%,100% { opacity:.4 } 50% { opacity:1 } }
        @keyframes float { 0%,100% { transform:translateY(0) } 50% { transform:translateY(-6px) } }
        @keyframes scroll { 0% { transform:translateX(0) } 100% { transform:translateX(-50%) } }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "14px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", background: scrolled ? "rgba(10,22,40,0.92)" : "transparent", backdropFilter: scrolled ? "blur(24px)" : "none", borderBottom: scrolled ? `1px solid ${DIVIDER}` : "none", transition: "all 0.5s ease" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 32, height: 32, borderRadius: 7, border: `1.5px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: GOLD, fontFamily: "'Libre Baskerville',serif" }}>J</div>
          <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: 3, color: IVORY }}>JCAB</span>
          <span style={{ fontSize: 9, color: TEXT_DIM, letterSpacing: 1 }}>POWERING ACTIVE ETF</span>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {[{ l:"Philosophy",h:"#s-phil" },{ l:"Holdings",h:"#s-hold" },{ l:"Performance",h:"#s-perf" },{ l:"Calculator",h:"#s-calc" },{ l:"Insights",h:"#s-insights" }].map((item,i) => (
            <a key={i} href={item.h} style={{ color: TEXT_MUTED, textDecoration: "none", fontSize: 11, letterSpacing: 1.5, fontWeight: 400, transition: "color 0.3s", textTransform: "uppercase" }}>{item.l}</a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "140px 48px 100px", position: "relative" }}>
        <div style={{ position: "absolute", top: "12%", left: "8%", width: 450, height: 450, background: "radial-gradient(circle, rgba(200,167,80,0.04) 0%, transparent 65%)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ opacity: 0, animation: "fadeUp .8s ease-out .2s forwards" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 20px", borderRadius: 100, border: "1px solid rgba(200,167,80,0.2)", background: GOLD_PALE, fontSize: 10, color: GOLD_DIM, letterSpacing: 2, textTransform: "uppercase" }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: GOLD, animation: "pulse 2.5s ease infinite" }} /> Active ETF · 16 Holdings · 2026
          </div>
        </div>
        <h1 style={{ fontFamily: "'Libre Baskerville',serif", fontSize: "clamp(34px, 5vw, 64px)", fontWeight: 400, lineHeight: 1.2, marginTop: 32, marginBottom: 28, maxWidth: 780, opacity: 0, animation: "fadeUp .8s ease-out .4s forwards" }}>
          빅테크를 넘어서는<br />
          <span style={{ fontWeight: 700, background: `linear-gradient(90deg,${GOLD_DIM},${GOLD},${GOLD_LIGHT},${GOLD},${GOLD_DIM})`, backgroundSize: "200% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "shimmer 5s linear infinite" }}>견고함의 가치</span>
        </h1>
        <p style={{ fontSize: 16, color: TEXT_MUTED, maxWidth: 480, lineHeight: 1.8, fontWeight: 300, opacity: 0, animation: "fadeUp .8s ease-out .65s forwards" }}>
          시대가 증명한 전통 우량주에 집중 투자하여<br />안정성과 주주환원의 가치를 동시에 추구합니다.
        </p>
        <div style={{ marginTop: 44, display: "flex", gap: 14, opacity: 0, animation: "fadeUp .8s ease-out .85s forwards" }}>
          <a href="#s-hold" style={{ padding: "13px 34px", borderRadius: 7, background: GOLD, color: NAVY, textDecoration: "none", fontSize: 13, fontWeight: 600, letterSpacing: 0.5 }}>포트폴리오 보기</a>
          <a href="#s-calc" style={{ padding: "13px 34px", borderRadius: 7, color: GOLD, textDecoration: "none", fontSize: 13, fontWeight: 500, border: "1px solid rgba(200,167,80,0.25)" }}>배당 계산기</a>
        </div>
        <div style={{ marginTop: 68, display: "flex", gap: 52, opacity: 0, animation: "fadeUp .8s ease-out 1s forwards" }}>
          {[{ num:16,s:"개",l:"편입 종목" },{ num:35,s:"년+",l:"평균 배당 이력" },{ num:8,s:".1%",l:"평균 배당 성장률" }].map((st,i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 400, color: GOLD, fontFamily: "'Libre Baskerville',serif" }}><AnimatedNumber value={st.num} suffix={st.s} /></div>
              <div style={{ fontSize: 10, color: TEXT_DIM, marginTop: 4, letterSpacing: 1.5, textTransform: "uppercase" }}>{st.l}</div>
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)", animation: "float 2.5s ease-in-out infinite" }}>
          <svg width="18" height="26" viewBox="0 0 18 26" fill="none"><rect x="1" y="1" width="16" height="24" rx="8" stroke={GOLD_DIM} strokeWidth="1" /><circle cx="9" cy="7" r="1.5" fill={GOLD}><animate attributeName="cy" values="7;17;7" dur="2.2s" repeatCount="indefinite" /></circle></svg>
        </div>
      </section>

      {/* TICKER */}
      <div style={{ padding: "16px 0", borderTop: `1px solid ${DIVIDER}`, borderBottom: `1px solid ${DIVIDER}`, overflow: "hidden" }}>
        <div style={{ display: "flex", gap: 44, animation: "scroll 35s linear infinite", whiteSpace: "nowrap" }}>
          {[...holdings,...holdings].map((h,i) => (
            <span key={i} style={{ fontSize: 11, color: TEXT_DIM, letterSpacing: 1.5 }}>
              <span style={{ color: GOLD_DIM, fontWeight: 500 }}>{h.ticker}</span> · {h.marketCap} · <span style={{ color: GREEN, fontSize: 10 }}>▲{h.divGrowth5Y}</span>
            </span>
          ))}
        </div>
      </div>

      {/* PHILOSOPHY */}
      <section id="s-phil" data-anim style={{ padding: "100px 48px", maxWidth: 1100, margin: "0 auto", ...ss("s-phil") }}>
        <SectionHeader tag="Investment Philosophy" title="투자" highlight="철학" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
          {philosophyData.map((item,i) => (
            <div key={i} style={{ background: NAVY_LIGHT, borderRadius: 14, padding: "34px 26px", border: `1px solid ${DIVIDER}`, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 14, right: 18, fontSize: 56, color: "rgba(200,167,80,0.04)", fontFamily: "'Libre Baskerville',serif", fontWeight: 700 }}>{item.num}</div>
              <div style={{ fontSize: 10, color: GOLD_DIM, letterSpacing: 2, marginBottom: 12, textTransform: "uppercase" }}>{item.sub}</div>
              <h3 style={{ fontSize: 20, fontWeight: 400, color: IVORY, marginBottom: 12, fontFamily: "'Libre Baskerville',serif" }}>{item.title}</h3>
              <p style={{ fontSize: 13.5, color: TEXT_MUTED, lineHeight: 1.75 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOLDINGS */}
      <section id="s-hold" data-anim style={{ padding: "100px 48px", maxWidth: 1100, margin: "0 auto", ...ss("s-hold") }}>
        <SectionHeader tag="Key Holdings · 2026.05 기준" title="주요" highlight="포트폴리오" desc="시가총액 순 정렬 · 카드에 마우스를 올려 핵심 투자 지표를 확인하세요" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(248px, 1fr))", gap: 14 }}>
          {holdings.map((h,i) => <HoldingCard key={i} h={h} />)}
        </div>
      </section>

      {/* PERFORMANCE */}
      <section id="s-perf" data-anim style={{ padding: "100px 48px", maxWidth: 1100, margin: "0 auto", ...ss("s-perf") }}>
        <SectionHeader tag="Performance" title="가상" highlight="성과 비교" desc="S&P 500 대비 Jcab ETF의 가상 수익률 및 변동성 비교" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 14 }}>
          <div style={{ background: NAVY_LIGHT, borderRadius: 14, padding: "24px 22px", border: `1px solid ${DIVIDER}` }}>
            <div style={{ fontSize: 10, color: TEXT_DIM, letterSpacing: 2, marginBottom: 3, textTransform: "uppercase" }}>Cumulative Return</div>
            <div style={{ fontSize: 16, color: IVORY, fontFamily: "'Libre Baskerville',serif", marginBottom: 16 }}>누적 수익률 추이</div>
            <div style={{ display: "flex", gap: 20, marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 18, height: 2.5, background: GOLD, borderRadius: 2 }} /><span style={{ fontSize: 11, color: IVORY }}>Jcab ETF</span></div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 18, height: 1.5, background: TEXT_MUTED, borderRadius: 2 }} /><span style={{ fontSize: 11, color: TEXT_MUTED }}>S&P 500</span></div>
            </div>
            <CanvasChart data1={chartData.jcab} data2={chartData.sp} color1={GOLD} color2={TEXT_MUTED} height={240} showArea />
          </div>
          <div style={{ background: NAVY_LIGHT, borderRadius: 14, padding: "24px 22px", border: `1px solid ${DIVIDER}` }}>
            <div style={{ fontSize: 10, color: TEXT_DIM, letterSpacing: 2, marginBottom: 3, textTransform: "uppercase" }}>Volatility Comparison</div>
            <div style={{ fontSize: 16, color: IVORY, fontFamily: "'Libre Baskerville',serif", marginBottom: 16 }}>변동성 비교 <span style={{ fontSize: 12, color: TEXT_DIM, fontFamily: "'Source Sans 3',sans-serif" }}>(연환산 %)</span></div>
            <div style={{ display: "flex", gap: 20, marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 18, height: 2.5, background: GREEN, borderRadius: 2 }} /><span style={{ fontSize: 11, color: IVORY }}>Jcab ETF</span></div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 18, height: 1.5, background: RED_SOFT, borderRadius: 2 }} /><span style={{ fontSize: 11, color: TEXT_MUTED }}>S&P 500</span></div>
            </div>
            <CanvasChart data1={chartData.jV} data2={chartData.sV} color1={GREEN} color2={RED_SOFT} height={240} showArea={false} ySuffix="%" xLabels={chartData.labels} />
          </div>
        </div>
        <p style={{ fontSize: 10, color: TEXT_DIM, marginTop: 14, textAlign: "center", opacity: 0.5, fontStyle: "italic", fontFamily: "'Libre Baskerville',serif" }}>* 본 데이터는 투자 전략을 설명하기 위한 가상 시뮬레이션이며, 실제 수익률을 보장하지 않습니다.</p>
      </section>

      {/* CALCULATOR */}
      <section id="s-calc" data-anim style={{ padding: "100px 48px", maxWidth: 1100, margin: "0 auto", ...ss("s-calc") }}>
        <SectionHeader tag="Dividend Calculator" title="Jcab 예상" highlight="배당금 계산기" desc="실제 종목별 배당률과 5Y 성장률 기반으로 예상 배당 수익을 계산합니다" />
        <div style={{ background: NAVY_LIGHT, borderRadius: 14, padding: "36px 32px", border: `1px solid ${DIVIDER}` }}>
          <DividendCalculator />
        </div>
      </section>

      {/* INSIGHTS */}
      <section id="s-insights" data-anim style={{ padding: "100px 48px", maxWidth: 1100, margin: "0 auto", ...ss("s-insights") }}>
        <SectionHeader tag="Market Insights" title="전문가" highlight="인사이트" desc="경기 방어와 고성장을 동시에 달성하는 Jcab 포트폴리오의 근거" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
          {insights.map((item,i) => (
            <div key={i} style={{ background: NAVY_LIGHT, borderRadius: 14, padding: "32px 32px", border: `1px solid ${DIVIDER}`, display: "flex", gap: 28, alignItems: "flex-start", borderLeft: `3px solid ${GOLD}40` }}>
              <div style={{ minWidth: 48, paddingTop: 4 }}><div style={{ fontSize: 32, fontWeight: 400, color: "rgba(200,167,80,0.12)", fontFamily: "'Libre Baskerville',serif" }}>{String(i+1).padStart(2,"0")}</div></div>
              <div>
                <div style={{ fontSize: 9, color: GOLD_DIM, letterSpacing: 2, marginBottom: 8, textTransform: "uppercase", fontFamily: "'Source Sans 3',sans-serif" }}>{item.tag}</div>
                <h3 style={{ fontSize: 19, fontWeight: 400, color: IVORY, marginBottom: 12, fontFamily: "'Libre Baskerville',serif" }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: TEXT_MUTED, lineHeight: 1.8 }}>{item.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28, padding: "24px 28px", borderRadius: 12, background: "rgba(200,167,80,0.04)", border: `1px solid ${DIVIDER}` }}>
          <div style={{ fontSize: 10, color: GOLD_DIM, letterSpacing: 2, marginBottom: 10, textTransform: "uppercase" }}>Conclusion</div>
          <p style={{ fontSize: 14, color: TEXT_MUTED, lineHeight: 1.8 }}>본 포트폴리오의 기업들은 안정적인 배당 성장과 높은 시가총액 순위를 통해 견고한 사업 모델과 성장 잠재력을 입증하고 있습니다. 필수적인 제품·서비스 제공, 강력한 시장 지배력, 그리고 지속적인 혁신을 통해 경기 변동에 대한 방어력과 장기적인 성장 동력을 동시에 확보하고 있어, 현재와 같은 불확실한 경제 환경에서 투자자들에게 매력적인 대안이 될 수 있습니다.</p>
          <div style={{ marginTop: 14, fontSize: 10, color: TEXT_DIM, fontStyle: "italic", fontFamily: "'Libre Baskerville',serif" }}>— 2026년 5월 기준, 경기 방어 및 고성장 기업 분석 보고서</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "52px 48px 32px", borderTop: `1px solid ${DIVIDER}`, marginTop: 40 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 36 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 28, height: 28, borderRadius: 6, border: `1.5px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: GOLD, fontFamily: "'Libre Baskerville',serif" }}>J</div>
                <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 3, color: IVORY }}>JCAB POWERING ACTIVE ETF</span>
              </div>
              <p style={{ fontSize: 13, color: TEXT_MUTED, maxWidth: 340, lineHeight: 1.75, fontFamily: "'Libre Baskerville',serif", fontStyle: "italic" }}>&ldquo;시대를 이기는 견고함, 주주환원의 가치를 더하다.&rdquo;</p>
            </div>
            <div>
              <div style={{ fontSize: 10, color: GOLD_DIM, letterSpacing: 2, marginBottom: 12, textTransform: "uppercase" }}>Sections</div>
              {[{ l:"투자 철학",h:"#s-phil" },{ l:"포트폴리오",h:"#s-hold" },{ l:"성과 분석",h:"#s-perf" },{ l:"배당 계산기",h:"#s-calc" },{ l:"인사이트",h:"#s-insights" }].map((item,j) => (
                <a key={j} href={item.h} style={{ display: "block", fontSize: 12, color: TEXT_MUTED, textDecoration: "none", marginBottom: 6 }}>{item.l}</a>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(123,143,168,0.08)", marginTop: 32, paddingTop: 18, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <p style={{ fontSize: 10, color: TEXT_DIM, opacity: 0.6 }}>© 2026 Jcab Powering Active ETF. All rights reserved.</p>
            <p style={{ fontSize: 10, color: TEXT_DIM, opacity: 0.6, maxWidth: 460 }}>본 웹사이트는 정보 제공 목적이며 투자 권유가 아닙니다. 투자 전 반드시 투자설명서를 확인하시기 바랍니다.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
