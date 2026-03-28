import { useState } from "react";
import {
  Wallet,
  AlertCircle,
  Users,
  CreditCard,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  ShoppingBag,
} from "lucide-react";

/* ─── Colour palette ─────────────────────────────────────────────────────── */
const C = {
  purple: "#7c6ff7",
  purpleLight: "#ede9fe",
  purpleMid: "#a78bfa",
  cyan: "#38bdf8",
  green: "#22c55e",
  red: "#f43f5e",
  text: "#111827",
  sub: "#6b7280",
  border: "#e5e7eb",
  card: "#ffffff",
  bg: "#f8fafc",
};

/* ─── Stat Card ──────────────────────────────────────────────────────────── */
const StatCard = ({ icon: Icon, iconColor, iconBg, label, value, sub, badge, badgeColor }) => (
  <div style={{
    background: C.card, borderRadius: "16px", padding: "20px 22px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.07)", flex: 1, minWidth: 0,
    display: "flex", flexDirection: "column", gap: "10px",
    border: `1px solid ${C.border}`,
  }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div style={{
        width: 42, height: 42, borderRadius: "12px",
        background: iconBg, display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon size={20} color={iconColor} strokeWidth={2} />
      </div>
    </div>
    <div>
      <p style={{ fontSize: "26px", fontWeight: "700", color: C.text, margin: 0, lineHeight: 1.2 }}>
        {value}
      </p>
      <p style={{ fontSize: "13px", color: C.sub, margin: "4px 0 0", display: "flex", alignItems: "center", gap: 6 }}>
        {label}
        {badge && (
          <span style={{
            fontSize: "11px", fontWeight: "600", padding: "1px 7px",
            borderRadius: "20px", background: badgeColor === "green" ? "#dcfce7" : "#fee2e2",
            color: badgeColor === "green" ? "#16a34a" : "#dc2626",
          }}>{badge}</span>
        )}
      </p>
    </div>
  </div>
);

/* ─── Bar Chart (pure SVG) ───────────────────────────────────────────────── */
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
const barData = [520, 780, 460, 610, 900, 480, 390, 540, 300];
const MAX_VAL = 1200;
const CHART_H = 160;
const CHART_W = 520;
const BAR_W = 34;
const GAP = (CHART_W - months.length * BAR_W) / (months.length + 1);
const HIGHLIGHT = 4; // May index

const BarChart = () => (
  <svg width="100%" viewBox={`0 0 ${CHART_W} ${CHART_H + 28}`} style={{ overflow: "visible" }}>
    {/* Y-axis labels */}
    {[0, 200, 400, 600, 800, 1000, 1200].map((v) => {
      const y = CHART_H - (v / MAX_VAL) * CHART_H;
      return (
        <g key={v}>
          <line x1={0} x2={CHART_W} y1={y} y2={y} stroke="#f0f0f5" strokeWidth={1} />
          <text x={-8} y={y + 4} textAnchor="end" fontSize={9} fill="#aaa">
            ${v === 0 ? "0" : v >= 1000 ? v / 1000 + "k" : v}
          </text>
        </g>
      );
    })}
    {/* Bars */}
    {months.map((m, i) => {
      const x = GAP + i * (BAR_W + GAP);
      const barH = (barData[i] / MAX_VAL) * CHART_H;
      const y = CHART_H - barH;
      const isHighlight = i === HIGHLIGHT;
      return (
        <g key={m}>
          <defs>
            <linearGradient id={`bgrad${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isHighlight ? C.purple : C.purpleMid} stopOpacity={isHighlight ? 1 : 0.5} />
              <stop offset="100%" stopColor={isHighlight ? C.purpleMid : C.purpleLight} stopOpacity={isHighlight ? 0.85 : 0.3} />
            </linearGradient>
          </defs>
          <rect
            x={x} y={y} width={BAR_W} height={barH}
            rx={7} fill={`url(#bgrad${i})`}
          />
          {isHighlight && (
            <>
              <circle cx={x + BAR_W / 2} cy={y - 10} r={4} fill={C.purple} />
              <rect x={x - 14} y={y - 40} width={72} height={28} rx={6}
                fill="white" stroke={C.border} strokeWidth={1}
                filter="drop-shadow(0 2px 6px rgba(0,0,0,0.1))" />
              <text x={x + BAR_W / 2 - 13} y={y - 28} fontSize={9} fontWeight="600" fill={C.purple}>● $598.00</text>
              <text x={x + BAR_W / 2 - 13} y={y - 16} fontSize={9} fontWeight="600" fill={C.purpleMid}>● $245.00</text>
            </>
          )}
          <text x={x + BAR_W / 2} y={CHART_H + 18} textAnchor="middle" fontSize={10} fill="#aaa">{m}</text>
        </g>
      );
    })}
  </svg>
);

/* ─── Semi-donut gauge ───────────────────────────────────────────────────── */
const Gauge = ({ percent }) => {
  const r = 52;
  const cx = 70, cy = 70;
  const circumference = Math.PI * r; // half circle
  const progress = (percent / 100) * circumference;
  const dashCount = 20;
  return (
    <svg width="140" height="80" viewBox="0 0 140 80">
      {Array.from({ length: dashCount }).map((_, i) => {
        const angle = (Math.PI / (dashCount - 1)) * i;
        const x1 = cx - Math.cos(angle) * (r - 6);
        const y1 = cy - Math.sin(angle) * (r - 6);
        const x2 = cx - Math.cos(angle) * (r + 6);
        const y2 = cy - Math.sin(angle) * (r + 6);
        const filled = i / (dashCount - 1) <= percent / 100;
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke={filled ? C.purple : "#e5e7eb"} strokeWidth="4" strokeLinecap="round" />
        );
      })}
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="18" fontWeight="700" fill={C.text}>
        {percent}%
      </text>
      <text x={cx} y={cy + 18} textAnchor="middle" fontSize="9" fill={C.sub}>+5%</text>
    </svg>
  );
};

/* ─── Recent Orders rows (static demo) ──────────────────────────────────── */
const recentOrders = [
  { customer: "Arjun Sharma", type: "Water Can", qty: 4, status: "Delivered", time: "9:14 AM" },
  { customer: "Priya Nair",   type: "Water Can", qty: 2, status: "Pending",   time: "10:02 AM" },
  { customer: "Ravi Kumar",   type: "Water Can", qty: 6, status: "Delivered", time: "11:30 AM" },
  { customer: "Deepa Menon",  type: "Water Can", qty: 1, status: "Cancelled", time: "12:05 PM" },
];

const statusChip = (s) => {
  const map = {
    Delivered: { bg: "#dcfce7", color: "#16a34a" },
    Pending:   { bg: "#fef9c3", color: "#ca8a04" },
    Cancelled: { bg: "#fee2e2", color: "#dc2626" },
  };
  const { bg, color } = map[s] || { bg: "#f3f4f6", color: "#6b7280" };
  return (
    <span style={{ fontSize: "11.5px", fontWeight: "600", padding: "3px 10px",
      borderRadius: "20px", background: bg, color }}>
      {s}
    </span>
  );
};

/* ─── Main Dashboard ─────────────────────────────────────────────────────── */
const Dashboard = () => {
  const [period, setPeriod] = useState("Current Month");

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div style={{ background: C.bg, minHeight: "100%", padding: "0", fontFamily: "'Inter','Segoe UI',sans-serif" }}>

      {/* ── Greeting ────────────────────────────────────────── */}
      <div style={{ marginBottom: "22px" }}>
        <h1 style={{ fontSize: "22px", fontWeight: "700", color: C.text, margin: 0 }}>
          {greeting}, Admin 👋
        </h1>
        <p style={{ color: C.sub, margin: "4px 0 0", fontSize: "13.5px" }}>
          Here's what's happening with your water delivery today.
        </p>
      </div>

      {/* ── Main 2-column grid ──────────────────────────────── */}
      <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>

        {/* LEFT COLUMN */}
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "20px" }}>

          {/* Stat Cards Row */}
          <div style={{ display: "flex", gap: "14px" }}>
            <StatCard
              icon={Wallet} iconColor={C.purple} iconBg={C.purpleLight}
              value="₹1,43,624" label="Total Revenue" badge="+8%" badgeColor="green"
            />
            <StatCard
              icon={AlertCircle} iconColor="#f59e0b" iconBg="#fef3c7"
              value="12" label="Pending Orders"
            />
            <StatCard
              icon={Users} iconColor="#3b82f6" iconBg="#dbeafe"
              value="7" label="Active Delivery Boys"
            />
            <StatCard
              icon={CreditCard} iconColor="#10b981" iconBg="#d1fae5"
              value="₹3,287" label="Today's Collection" badge="+6%" badgeColor="green"
            />
          </div>

          {/* Average Sales Chart */}
          <div style={{
            background: C.card, borderRadius: "16px", padding: "22px 24px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.07)", border: `1px solid ${C.border}`,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
              <div>
                <p style={{ fontSize: "15px", fontWeight: "700", color: C.text, margin: 0 }}>Average Sales</p>
                <p style={{ fontSize: "12px", color: C.sub, margin: "2px 0 0" }}>Sales overview from all channels</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{
                  display: "flex", alignItems: "center", gap: "6px",
                  background: "#f3f4f6", borderRadius: "8px", padding: "6px 12px",
                  fontSize: "12px", color: C.sub, cursor: "pointer",
                }}>
                  <CalendarDays size={14} />
                  {period}
                  <span style={{ fontSize: "10px" }}>▾</span>
                </div>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: "#f3f4f6",
                  display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <ArrowUpRight size={14} color={C.sub} />
                </div>
              </div>
            </div>

            {/* Offline / Online totals */}
            <div style={{ display: "flex", gap: "28px", marginBottom: "20px" }}>
              <div>
                <p style={{ fontSize: "11px", color: C.sub, margin: 0, fontWeight: "500" }}>Offline</p>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <p style={{ fontSize: "22px", fontWeight: "700", color: C.text, margin: 0 }}>₹12,201</p>
                  <span style={{ fontSize: "11px", fontWeight: "600", padding: "2px 7px", borderRadius: 20,
                    background: "#fee2e2", color: "#dc2626" }}>-11%</span>
                </div>
              </div>
              <div>
                <p style={{ fontSize: "11px", color: C.sub, margin: 0, fontWeight: "500" }}>Online</p>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <p style={{ fontSize: "22px", fontWeight: "700", color: C.text, margin: 0 }}>₹1,00,799</p>
                  <span style={{ fontSize: "11px", fontWeight: "600", padding: "2px 7px", borderRadius: 20,
                    background: "#dcfce7", color: "#16a34a" }}>+6%</span>
                </div>
              </div>
            </div>

            <div style={{ paddingLeft: "20px" }}>
              <BarChart />
            </div>
          </div>

          {/* Recent Orders */}
          <div style={{
            background: C.card, borderRadius: "16px", padding: "20px 24px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.07)", border: `1px solid ${C.border}`,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <p style={{ fontSize: "15px", fontWeight: "700", color: C.text, margin: 0 }}>Recent Orders</p>
              <span style={{ fontSize: "12.5px", color: C.purple, fontWeight: "600", cursor: "pointer" }}>View all →</span>
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                  {["Customer", "Type", "Qty", "Status", "Time"].map((h) => (
                    <th key={h} style={{ textAlign: "left", padding: "0 0 10px", fontWeight: "600",
                      color: C.sub, fontSize: "11.5px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((row, i) => (
                  <tr key={i} style={{ borderBottom: i < recentOrders.length - 1 ? `1px solid ${C.border}` : "none" }}>
                    <td style={{ padding: "12px 0" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: "50%", background: C.purpleLight,
                          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                        }}>
                          <Users size={14} color={C.purple} />
                        </div>
                        <span style={{ fontWeight: "500", color: C.text }}>{row.customer}</span>
                      </div>
                    </td>
                    <td style={{ padding: "12px 0", color: C.sub }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <ShoppingBag size={13} color={C.purpleMid} />
                        {row.type}
                      </div>
                    </td>
                    <td style={{ padding: "12px 0", color: C.text, fontWeight: "500" }}>{row.qty} cans</td>
                    <td style={{ padding: "12px 0" }}>{statusChip(row.status)}</td>
                    <td style={{ padding: "12px 0", color: C.sub }}>{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div style={{ width: "240px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "16px" }}>

          {/* Formation Status */}
          <div style={{
            background: C.card, borderRadius: "16px", padding: "20px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.07)", border: `1px solid ${C.border}`,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
              <p style={{ fontWeight: "700", color: C.text, fontSize: "14px", margin: 0 }}>Delivery Status</p>
              <ArrowUpRight size={15} color={C.sub} style={{ cursor: "pointer" }} />
            </div>
            <p style={{ fontSize: "12px", color: C.green, fontWeight: "600", margin: "0 0 14px",
              display: "flex", alignItems: "center", gap: 4 }}>
              <CheckCircle2 size={13} /> In progress
            </p>

            {/* Progress bar */}
            <div style={{ background: "#f3f4f6", borderRadius: "8px", height: "10px", overflow: "hidden", marginBottom: "6px" }}>
              <div style={{
                width: "62%", height: "100%", borderRadius: "8px",
                background: `linear-gradient(90deg, ${C.purple}, ${C.purpleMid})`,
              }} />
            </div>
            <p style={{ fontSize: "11px", color: C.sub, margin: "0 0 14px" }}>62% of today's orders delivered</p>

            <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "10px 12px", marginBottom: "14px" }}>
              <p style={{ fontWeight: "700", color: C.text, fontSize: "13px", margin: "0 0 2px" }}>Estimated Completion</p>
              <p style={{ fontSize: "11.5px", color: C.sub, margin: 0, display: "flex", alignItems: "center", gap: 4 }}>
                <Clock size={12} /> 3–5 hours remaining
              </p>
            </div>

            <button style={{
              width: "100%", padding: "10px", borderRadius: "10px", border: `1px solid ${C.border}`,
              background: C.card, fontWeight: "600", fontSize: "13px", color: C.text,
              cursor: "pointer", transition: "background 0.2s",
            }}>
              View Status
            </button>
          </div>

          {/* Success Rate */}
          <div style={{
            background: C.card, borderRadius: "16px", padding: "20px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.07)", border: `1px solid ${C.border}`,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
              <p style={{ fontWeight: "700", color: C.text, fontSize: "14px", margin: 0 }}>Success Rate</p>
              <ArrowUpRight size={15} color={C.sub} style={{ cursor: "pointer" }} />
            </div>
            <p style={{ fontSize: "11.5px", color: C.sub, margin: "0 0 14px" }}>Delivery completion rate</p>

            <div style={{ display: "flex", justifyContent: "center", marginBottom: "8px" }}>
              <Gauge percent={51} />
            </div>

            <p style={{ fontSize: "11.5px", color: C.sub, textAlign: "center", margin: "0 0 16px", lineHeight: 1.5 }}>
              Hooray! You've earned <strong style={{ color: C.text }}>₹150 today</strong> and
              {" "}<strong style={{ color: C.text }}>₹1,470 this week</strong>. Keep it up!
            </p>

            <div style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${C.border}`, paddingTop: "14px" }}>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: "11px", color: C.sub, margin: "0 0 2px", fontWeight: "500" }}>Customers</p>
                <p style={{ fontSize: "17px", fontWeight: "700", color: C.text, margin: 0 }}>1,250</p>
              </div>
              <div style={{ width: 1, background: C.border }} />
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: "11px", color: C.sub, margin: "0 0 2px", fontWeight: "500" }}>New Users</p>
                <p style={{ fontSize: "17px", fontWeight: "700", color: C.text, margin: 0 }}>348</p>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div style={{
            background: `linear-gradient(135deg, ${C.purple}, #6366f1)`,
            borderRadius: "16px", padding: "20px",
            boxShadow: "0 4px 14px rgba(124,111,247,0.35)",
          }}>
            <p style={{ fontWeight: "700", color: "#fff", fontSize: "14px", margin: "0 0 4px" }}>Watercans Left</p>
            <p style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.7)", margin: "0 0 14px" }}>Current inventory</p>
            <p style={{ fontSize: "32px", fontWeight: "800", color: "#fff", margin: "0 0 4px", lineHeight: 1 }}>
              284
            </p>
            <p style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.7)", margin: 0, display: "flex", alignItems: "center", gap: 4 }}>
              <TrendingDown size={13} /> 36 dispatched today
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
