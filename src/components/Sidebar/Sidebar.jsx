import { NavLink } from "react-router-dom";
import {
  Home,
  ShoppingBag,
  Users,
  Truck,
  BarChart2,
  Bell,
  Settings,
  PackagePlus,
  FolderPlus,
} from "lucide-react";
import { Map as MapIcon } from "lucide-react";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition
     ${
       isActive
         ? "bg-blue-100 text-blue-600 font-medium"
         : "text-gray-600 hover:bg-gray-100"
     }`;

  return (
    <aside className="w-64 h-screen bg-white flex flex-col overflow-y-auto">
      {" "}
      {/* Logo */}
      <div className="px-6 py-5 text-xl font-bold text-blue-600">
        Admin Panel
      </div>
      {/* Menu */}
      <nav className=" px-3 space-y-1">
        <NavLink to="/dashboard" className={linkClass}>
          <Home size={18} />
          Dashboard
        </NavLink>

        {/* Orders */}
        <div className="mt-4">
          <p className="px-4 text-xs text-gray-400 uppercase mb-1">Orders</p>
          <NavLink to="/orders/upcoming" className={linkClass}>
            <ShoppingBag size={18} />
            Upcoming Orders
          </NavLink>
          <NavLink to="/orders/completed" className={linkClass}>
            <ShoppingBag size={18} />
            Completed Orders
          </NavLink>
          <NavLink to="/orders/zones" className={linkClass}>
            <ShoppingBag size={18} />
            Zones
          </NavLink>
        </div>

        {/* Store*/}
        <div className="mt-4">
          <p className="px-4 text-xs text-gray-400 uppercase mb-1">Store</p>
          <NavLink to="/add-category" className={linkClass}>
            <FolderPlus size={18} />
            Add Category
          </NavLink>
          <NavLink to="/add-product" className={linkClass}>
            <PackagePlus size={18} />
            Add Product
          </NavLink>

          <NavLink to="/addons" className={linkClass}>
            <PackagePlus size={18} />
            Addons
          </NavLink>
          <NavLink to="/watercan" className={linkClass}>
            <PackagePlus size={18} />
            Watercans
          </NavLink>
        </div>

        {/* Customers */}
        <div className="mt-4">
          <p className="px-4 text-xs text-gray-400 uppercase mb-1">Customers</p>
          <NavLink to="/customers/pending" className={linkClass}>
            <Users size={18} />
            Pending Requests
          </NavLink>
          <NavLink to="/customers/approved" className={linkClass}>
            <Users size={18} />
            Approved Customers
          </NavLink>
          <NavLink to="/customers/rejected" className={linkClass}>
            <Users size={18} />
            Rejected Customers
          </NavLink>
        </div>

        {/* Drivers */}
        {/* Drivers */}
        <div className="mt-4">
          <p className="px-4 text-xs text-gray-400 uppercase mb-1">Drivers</p>

          <div className="ml-4 space-y-1">
            <NavLink to="/drivers" className={linkClass}>
              <Truck size={18} />
              All Drivers
            </NavLink>

            <NavLink to="/drivers/create" className={linkClass}>
              <Truck size={18} />
              Create New Driver
            </NavLink>
          </div>
        </div>
        {/* Map Section */}
        <div className="mt-4">
          <p className="px-4 text-xs text-gray-400 uppercase mb-1">Map</p>

          <div className="ml-4 space-y-1">
            <NavLink to="/map" className={linkClass}>
              <MapIcon size={18} />
              Create Zone
            </NavLink>

            <NavLink to="/zones" className={linkClass}>
              <MapIcon size={18} />
              All Zones
            </NavLink>
          </div>
        </div>

        {/* Reports */}
        <div className="mt-4">
          <p className="px-4 text-xs text-gray-400 uppercase mb-1">Reports</p>

          <NavLink to="/reports/leave-management" className={linkClass}>
            <BarChart2 size={18} />
            Leave Management
          </NavLink>
          <NavLink to="/reports/transactions" className={linkClass}>
            <BarChart2 size={18} />
            Transactions Report
          </NavLink>
        </div>
      </nav>
      {/* Bottom */}
      <div className="px-3 pb-4 space-y-1">
        <NavLink to="/notifications" className={linkClass}>
          <Bell size={18} />
          Notifications
        </NavLink>
        {/* <NavLink to="/profile" className={linkClass}>
          <Settings size={18} />
          Profile
        </NavLink> */}
      </div>
    </aside>
  );
};

export default Sidebar;

// import { NavLink } from "react-router-dom";
// import { useState } from "react";
// import {
//   Home,
//   ShoppingBag,
//   Users,
//   Truck,
//   BarChart2,
//   Bell,
//   Settings,
//   PackagePlus,
//   FolderPlus,
//   ChevronRight,
//   Droplets,
//   Sun,
//   Moon,
// } from "lucide-react";
// import { Map as MapIcon } from "lucide-react";

// const NAV_SECTIONS = [
//   {
//     label: null,
//     items: [{ to: "/dashboard", icon: Home, label: "Dashboard" }],
//   },
//   {
//     label: "Orders",
//     items: [
//       { to: "/orders/upcoming", icon: ShoppingBag, label: "Upcoming Orders" },
//       { to: "/orders/completed", icon: ShoppingBag, label: "Completed Orders" },
//     ],
//   },
//   {
//     label: "Store",
//     items: [
//       { to: "/add-product", icon: PackagePlus, label: "Add Product" },
//       { to: "/add-category", icon: FolderPlus, label: "Add Category" },
//       { to: "/addons", icon: PackagePlus, label: "Addons" },
//       { to: "/watercan", icon: PackagePlus, label: "Watercans" },
//     ],
//   },
//   {
//     label: "Customers",
//     items: [
//       { to: "/customers/pending", icon: Users, label: "Pending Requests" },
//       { to: "/customers/approved", icon: Users, label: "Approved Customers" },
//       { to: "/customers/rejected", icon: Users, label: "Rejected Customers" },
//     ],
//   },
//   {
//     label: "Drivers",
//     items: [
//       { to: "/drivers", icon: Truck, label: "All Drivers" },
//       { to: "/drivers/create", icon: Truck, label: "Create New Driver" },
//     ],
//   },
//   {
//     label: "Map",
//     items: [
//       { to: "/map", icon: MapIcon, label: "Create Zone" },
//       { to: "/zones", icon: MapIcon, label: "All Zones" },
//     ],
//   },
//   {
//     label: "Reports",
//     items: [
//       { to: "/reports/attendance", icon: BarChart2, label: "Attendance Reports" },
//       { to: "/reports/transactions", icon: BarChart2, label: "Transactions Report" },
//     ],
//   },
// ];

// const BOTTOM_ITEMS = [
//   { to: "/notifications", icon: Bell, label: "Notifications" },
//   { to: "/profile", icon: Settings, label: "Profile & Settings" },
// ];

// /* ── Theme tokens ─────────────────────────────────────────────────────────── */
// const themes = {
//   dark: {
//     sidebar: "linear-gradient(180deg, #0f172a 0%, #111827 60%, #0f172a 100%)",
//     border: "rgba(255,255,255,0.07)",
//     logoSub: "rgba(255,255,255,0.38)",
//     sectionLabel: "rgba(255,255,255,0.25)",
//     navText: "rgba(255,255,255,0.6)",
//     navTextActive: "#fff",
//     navActiveBg: "linear-gradient(135deg,rgba(56,189,248,0.22),rgba(99,102,241,0.22))",
//     navActiveBorder: "rgba(99,102,241,0.4)",
//     navHoverBg: "rgba(255,255,255,0.07)",
//     iconBg: "rgba(255,255,255,0.07)",
//     iconActiveBg: "linear-gradient(135deg,#38bdf8,#818cf8)",
//     logoBg: "linear-gradient(135deg,#38bdf8,#818cf8)",
//     logoShadow: "0 4px 14px rgba(56,189,248,0.35)",
//     logoText: "#fff",
//     divider: "rgba(255,255,255,0.07)",
//     scrollThumb: "rgba(255,255,255,0.14)",
//     toggleBg: "rgba(255,255,255,0.08)",
//     toggleBorder: "rgba(255,255,255,0.12)",
//     toggleIcon: "#94a3b8",
//     toggleIconHover: "#e2e8f0",
//     glowTop: "rgba(56,189,248,0.12)",
//     glowBottom: "rgba(99,102,241,0.12)",
//   },
//   light: {
//     sidebar: "linear-gradient(180deg, #f8fafc 0%, #f1f5f9 60%, #f8fafc 100%)",
//     border: "rgba(0,0,0,0.08)",
//     logoSub: "#64748b",
//     sectionLabel: "#64748b",
//     navText: "#334155",
//     navTextActive: "#0f172a",
//     navActiveBg: "linear-gradient(135deg,rgba(56,189,248,0.15),rgba(99,102,241,0.12))",
//     navActiveBorder: "rgba(99,102,241,0.3)",
//     navHoverBg: "rgba(0,0,0,0.04)",
//     iconBg: "rgba(0,0,0,0.05)",
//     iconActiveBg: "linear-gradient(135deg,#38bdf8,#818cf8)",
//     logoBg: "linear-gradient(135deg,#38bdf8,#818cf8)",
//     logoShadow: "0 4px 14px rgba(56,189,248,0.3)",
//     logoText: "#fff",
//     divider: "rgba(0,0,0,0.07)",
//     scrollThumb: "rgba(0,0,0,0.12)",
//     toggleBg: "rgba(0,0,0,0.05)",
//     toggleBorder: "rgba(0,0,0,0.1)",
//     toggleIcon: "#64748b",
//     toggleIconHover: "#1e293b",
//     glowTop: "rgba(56,189,248,0.08)",
//     glowBottom: "rgba(99,102,241,0.08)",
//   },
// };

// /* ── NavItem ──────────────────────────────────────────────────────────────── */
// const NavItem = ({ to, icon: Icon, label, t }) => (
//   <NavLink
//     to={to}
//     style={({ isActive }) => ({
//       display: "flex",
//       alignItems: "center",
//       gap: "12px",
//       padding: "9px 14px",
//       borderRadius: "11px",
//       fontSize: "13.5px",
//       fontWeight: isActive ? "600" : "400",
//       color: isActive ? t.navTextActive : t.navText,
//       background: isActive ? t.navActiveBg : "transparent",
//       boxShadow: isActive ? `inset 0 0 0 1px ${t.navActiveBorder}` : "none",
//       transition: "all 0.2s ease",
//       textDecoration: "none",
//     })}
//     className="sb-nav-item"
//   >
//     {({ isActive }) => (
//       <>
//         <span
//           className="sb-icon"
//           style={{
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             width: "32px",
//             height: "32px",
//             borderRadius: "8px",
//             background: isActive ? t.iconActiveBg : t.iconBg,
//             flexShrink: 0,
//             transition: "all 0.2s ease",
//           }}
//         >
//           <Icon
//             size={15}
//             strokeWidth={isActive ? 2.5 : 2}
//             color={isActive ? "#fff" : undefined}
//           />
//         </span>
//         <span style={{ flex: 1, letterSpacing: "0.01em" }}>{label}</span>
//         {isActive && <ChevronRight size={13} style={{ opacity: 0.5 }} />}
//       </>
//     )}
//   </NavLink>
// );

// /* ── Sidebar ──────────────────────────────────────────────────────────────── */
// const Sidebar = () => {
//   const [isDark, setIsDark] = useState(false);
//   const t = isDark ? themes.dark : themes.light;

//   return (
//     <>
//       <style>{`
//         .sb-nav-item:hover {
//           background: ${t.navHoverBg} !important;
//           color: ${t.navTextActive} !important;
//         }
//         .sb-nav-item:hover .sb-icon {
//           background: ${isDark ? "rgba(255,255,255,0.13)" : "rgba(0,0,0,0.09)"} !important;
//         }
//         .sb-scroll::-webkit-scrollbar { width: 4px; }
//         .sb-scroll::-webkit-scrollbar-track { background: transparent; }
//         .sb-scroll::-webkit-scrollbar-thumb {
//           background: ${t.scrollThumb};
//           border-radius: 4px;
//         }
//         .sb-toggle:hover {
//           background: ${isDark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.09)"} !important;
//           color: ${t.toggleIconHover} !important;
//         }
//       `}</style>

//       <aside
//         style={{
//           width: "272px",
//           minWidth: "272px",
//           height: "100vh",
//           background: t.sidebar,
//           display: "flex",
//           flexDirection: "column",
//           borderRight: `1px solid ${t.border}`,
//           position: "relative",
//           overflow: "hidden",
//           transition: "background 0.35s ease, border-color 0.35s ease",
//         }}
//       >
//         {/* Decorative glow blobs */}
//         <div style={{
//           position: "absolute", top: "-70px", left: "-70px",
//           width: "220px", height: "220px", borderRadius: "50%",
//           background: `radial-gradient(circle, ${t.glowTop} 0%, transparent 70%)`,
//           pointerEvents: "none",
//         }} />
//         <div style={{
//           position: "absolute", bottom: "50px", right: "-70px",
//           width: "200px", height: "200px", borderRadius: "50%",
//           background: `radial-gradient(circle, ${t.glowBottom} 0%, transparent 70%)`,
//           pointerEvents: "none",
//         }} />

//         {/* ── Logo Row ─────────────────────────────────────────── */}
//         <div style={{
//           padding: "20px 18px 16px",
//           display: "flex",
//           alignItems: "center",
//           gap: "12px",
//           borderBottom: `1px solid ${t.border}`,
//         }}>
//           {/* Brand */}
//           <div style={{
//             width: "38px", height: "38px", borderRadius: "11px",
//             background: t.logoBg,
//             display: "flex", alignItems: "center", justifyContent: "center",
//             boxShadow: t.logoShadow, flexShrink: 0,
//           }}>
//             <Droplets size={19} color="#fff" strokeWidth={2.5} />
//           </div>
//           <div style={{ flex: 1 }}>
//             <p style={{
//               fontSize: "15.5px", fontWeight: "700", color: isDark ? "#fff" : "#1e293b",
//               margin: 0, lineHeight: 1.2
//             }}>
//               Axa
//             </p>
//             <p style={{
//               fontSize: "10.5px", color: t.logoSub, margin: 0,
//               letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: "500"
//             }}>
//               Admin Panel
//             </p>
//           </div>

//           {/* Theme Toggle */}
//           <button
//             className="sb-toggle"
//             onClick={() => setIsDark((prev) => !prev)}
//             title={isDark ? "Switch to Light" : "Switch to Dark"}
//             style={{
//               width: "34px", height: "34px", borderRadius: "9px",
//               border: `1px solid ${t.toggleBorder}`,
//               background: t.toggleBg,
//               color: t.toggleIcon,
//               display: "flex", alignItems: "center", justifyContent: "center",
//               cursor: "pointer", flexShrink: 0,
//               transition: "all 0.2s ease",
//             }}
//           >
//             {isDark
//               ? <Sun size={15} strokeWidth={2} />
//               : <Moon size={15} strokeWidth={2} />}
//           </button>
//         </div>

//         {/* ── Scrollable Nav ───────────────────────────────────── */}
//         <nav
//           className="sb-scroll"
//           style={{
//             flex: 1, overflowY: "auto",
//             padding: "12px 12px", display: "flex",
//             flexDirection: "column", gap: "2px",
//           }}
//         >
//           {NAV_SECTIONS.map((section, idx) => (
//             <div key={idx} style={{ marginBottom: "4px" }}>
//               {section.label && (
//                 <p style={{
//                   fontSize: "10px", fontWeight: "600",
//                   color: t.sectionLabel,
//                   textTransform: "uppercase", letterSpacing: "0.1em",
//                   padding: "4px 14px", margin: "6px 0 2px",
//                   transition: "color 0.3s ease",
//                 }}>
//                   {section.label}
//                 </p>
//               )}
//               {section.items.map((item) => (
//                 <NavItem key={item.to} {...item} t={t} />
//               ))}
//             </div>
//           ))}
//         </nav>

//         {/* ── Divider ─────────────────────────────────────────── */}
//         <div style={{ height: "1px", background: t.divider, margin: "0 12px" }} />

//         {/* ── Bottom Actions ──────────────────────────────────── */}
//         <div style={{ padding: "10px 12px 18px", display: "flex", flexDirection: "column", gap: "2px" }}>
//           {BOTTOM_ITEMS.map((item) => (
//             <NavItem key={item.to} {...item} t={t} />
//           ))}
//         </div>
//       </aside>
//     </>
//   );
// };

// export default Sidebar;
