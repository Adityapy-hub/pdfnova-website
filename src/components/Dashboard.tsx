import React, { useState } from "react";
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  LineChart, Line, BarChart, Bar, Legend
} from "recharts";
import { 
  Activity, Users, Clock, ShieldCheck, Database, HardDrive, RefreshCw, Trash2, 
  Search, Server, CheckCircle, Wifi, Play
} from "lucide-react";

// Mock Analytical Data arrays
const DOCUMENT_VOLUME_DATA = [
  { name: "Mon", "Convert PDF": 4200, "AI Summary": 2400, "OCR Parse": 1200 },
  { name: "Tue", "Convert PDF": 4800, "AI Summary": 2800, "OCR Parse": 1400 },
  { name: "Wed", "Convert PDF": 5100, "AI Summary": 3100, "OCR Parse": 1900 },
  { name: "Thu", "Convert PDF": 4700, "AI Summary": 3500, "OCR Parse": 2100 },
  { name: "Fri", "Convert PDF": 5900, "AI Summary": 4150, "OCR Parse": 2800 },
  { name: "Sat", "Convert PDF": 3200, "AI Summary": 1800, "OCR Parse": 900 },
  { name: "Sun", "Convert PDF": 3800, "AI Summary": 2200, "OCR Parse": 1100 }
];

const LATENCY_PERFORMANCE_DATA = [
  { hour: "00:00", "Base Conversion (ms)": 480, "AI Thread (ms)": 1200 },
  { hour: "04:00", "Base Conversion (ms)": 410, "AI Thread (ms)": 980 },
  { hour: "08:00", "Base Conversion (ms)": 620, "AI Thread (ms)": 1540 },
  { hour: "12:00", "Base Conversion (ms)": 590, "AI Thread (ms)": 1410 },
  { hour: "16:00", "Base Conversion (ms)": 510, "AI Thread (ms)": 1100 },
  { hour: "20:00", "Base Conversion (ms)": 550, "AI Thread (ms)": 1390 }
];

interface MockUser {
  id: string;
  email: string;
  tier: "Lite Free" | "Nova Pro" | "Enterprise";
  status: "Active" | "Deactivated" | "Pending";
  registered: string;
  conversions: number;
}

const INITIAL_USERS: MockUser[] = [
  { id: "USR-0891", email: "arthur.p@aura-development.com", tier: "Enterprise", status: "Active", registered: "2026-01-14", conversions: 481 },
  { id: "USR-0453", email: "julia.vance@neosync.dev", tier: "Nova Pro", status: "Active", registered: "2026-03-22", conversions: 194 },
  { id: "USR-1122", email: "guest.demo@gmail.com", tier: "Lite Free", status: "Active", registered: "2026-05-18", conversions: 4 },
  { id: "USR-8419", email: "marcus.k@solatech.io", tier: "Enterprise", status: "Active", registered: "2026-02-01", conversions: 890 },
  { id: "USR-0382", email: "fiona.clark@cloudscale.net", tier: "Nova Pro", status: "Pending", registered: "2026-05-22", conversions: 0 }
];

export default function Dashboard() {
  const [users, setUsers] = useState<MockUser[]>(INITIAL_USERS);
  const [searchTerm, setSearchTerm] = useState("");
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    "[SYSTEM] Initiating PDFNova telemetry stream...",
    "[SERVER] Listening on cloud run ingress: Port 3000 mapping successful",
    "[CONFIG] Server-side Gemini model instantiated: gemini-3.5-flash",
    "[DATABASE] Local ephemeral cache table initialized (3600 seconds sweep sequence loaded)",
    "[SECURITY] Cloud storage bucket encryption standard applied: SHA-256 AES"
  ]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filterUsers = users.filter((u) => 
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRefreshStats = () => {
    setIsRefreshing(true);
    setConsoleLogs(prev => [
      `[STATS] Initiated full system telemetry synchronization at ${new Date().toLocaleTimeString()}...`,
      "[SERVER] Polled node load metric: CPU 12.4%, MEM 34.1%",
      "[CACHE] Sweeping expired document buffers (0 bytes deleted, all current sessions fresh)",
      ...prev
    ]);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1200);
  };

  const handleToggleStatus = (id: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const newStatus = u.status === "Active" ? "Deactivated" : "Active";
        setConsoleLogs(cl => [
          `[USER] Modifying status for ${u.email} to: ${newStatus}`,
          ...cl
        ]);
        return { ...u, status: newStatus };
      }
      return u;
    }));
  };

  const handleAddDemoUser = () => {
    const newId = `USR-${Math.floor(1000 + Math.random() * 9000)}`;
    const randomE = `user.${Math.floor(Math.random() * 99)}@pdfnova.net`;
    const newU: MockUser = {
      id: newId,
      email: randomE,
      tier: "Nova Pro",
      status: "Active",
      registered: new Date().toISOString().split("T")[0],
      conversions: 1
    };
    setUsers(prev => [newU, ...prev]);
    setConsoleLogs(prev => [
      `[LICENSING] Created demo Nova Pro user node successfully: ${randomE}`,
      ...prev
    ]);
  };

  return (
    <main className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 select-none">
      
      {/* Title & Refresh */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="font-display font-bold text-3xl text-white tracking-tight">
            Dashboard <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">Telemetry Console</span>
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Real-time server processing logs, document conversion stats, and license accounts database.
          </p>
        </div>
        
        <button
          onClick={handleRefreshStats}
          disabled={isRefreshing}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-white/5 rounded-xl text-xs font-semibold text-white transition-all flex items-center space-x-2 shrink-0 select-none cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-neon-blue" : "text-slate-400"}`} />
          <span>{isRefreshing ? "Synchronizing Telemetry..." : "Synchronize System"}</span>
        </button>
      </div>

      {/* Operational Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        <div className="glass-panel p-5 rounded-2xl flex items-center space-x-4 border-l-2 border-l-neon-blue">
          <div className="p-3 rounded-xl bg-neon-blue/10 text-neon-blue">
            <Activity className="w-5 h-5 animate-neon-pulse" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Cumulative Throughput</p>
            <p className="text-xl sm:text-2xl text-white font-display font-semibold mt-0.5">184,923</p>
            <span className="text-[9px] text-emerald-400 font-medium">▲ +14.5% vs last week</span>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl flex items-center space-x-4 border-l-2 border-l-neon-purple">
          <div className="p-3 rounded-xl bg-neon-purple/10 text-neon-purple">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Registered Accounts</p>
            <p className="text-xl sm:text-2xl text-white font-display font-semibold mt-0.5">2,810</p>
            <span className="text-[9px] text-emerald-400 font-medium">▲ +48 since yesterday</span>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl flex items-center space-x-4 border-l-2 border-l-emerald-500">
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Average Cloud Latency</p>
            <p className="text-xl sm:text-2xl text-white font-display font-semibold mt-0.5">520 ms</p>
            <span className="text-[9px] text-teal-400 font-medium">● Latency optimal</span>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl flex items-center space-x-4 border-l-2 border-l-neon-pink">
          <div className="p-3 rounded-xl bg-neon-pink/10 text-neon-pink">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Scratch Cache Swept</p>
            <p className="text-xl sm:text-2xl text-white font-display font-semibold mt-0.5">100.0%</p>
            <span className="text-[9px] text-slate-400 font-medium font-mono">Sweeping hourly</span>
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        
        {/* Chart 1: Conversion volumes */}
        <div className="glass-panel p-6 rounded-3xl relative overflow-hidden flex flex-col h-[340px]">
          <h3 className="font-display font-bold text-sm text-slate-300 mb-4 tracking-wider uppercase flex items-center gap-1.5">
            <Server className="w-4 h-4 text-neon-blue" />
            <span>Weekly Dynamic Document volumes</span>
          </h3>
          <div className="flex-1 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DOCUMENT_VOLUME_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPDF" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00C2FF" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#00C2FF" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorAI" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: 10 }} />
                <YAxis stroke="#64748b" style={{ fontSize: 10 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#0b111e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 11 }} 
                  labelStyle={{ color: "#fff", fontWeight: "bold" }}
                />
                <Legend iconType="circle" style={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="Convert PDF" stroke="#00C2FF" strokeWidth={2} fillOpacity={1} fill="url(#colorPDF)" />
                <Area type="monotone" dataKey="AI Summary" stroke="#7C3AED" strokeWidth={2} fillOpacity={1} fill="url(#colorAI)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: System latency speed */}
        <div className="glass-panel p-6 rounded-3xl relative overflow-hidden flex flex-col h-[340px]">
          <h3 className="font-display font-bold text-sm text-slate-300 mb-4 tracking-wider uppercase flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-neon-purple" />
            <span>Response Processing Speed Latencies</span>
          </h3>
          <div className="flex-1 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={LATENCY_PERFORMANCE_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="hour" stroke="#64748b" style={{ fontSize: 10 }} />
                <YAxis stroke="#64748b" style={{ fontSize: 10 }} unit="ms" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#0b111e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 11 }}
                  labelStyle={{ color: "#fff", fontWeight: "bold" }}
                />
                <Legend iconType="circle" />
                <Line type="monotone" dataKey="Base Conversion (ms)" stroke="#00C2FF" strokeWidth={2} activeDot={{ r: 4 }} />
                <Line type="monotone" dataKey="AI Thread (ms)" stroke="#EC4899" strokeWidth={2} strokeDasharray="3 3" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Main accounts database & live logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Accounts tables */}
        <div className="glass-panel p-6 rounded-3xl co-span-1 lg:col-span-2 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center space-x-2">
              <Database className="w-5 h-5 text-neon-blue" />
              <h3 className="font-display font-bold text-lg text-white">License Registry</h3>
            </div>
            
            <button
              onClick={handleAddDemoUser}
              className="py-1 px-2.5 bg-gradient-to-r from-neon-blue to-neon-purple text-white text-[10px] font-bold rounded-lg uppercase tracking-wide flex items-center gap-1 select-none cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 inline" />
              Add Pro License
            </button>
          </div>

          {/* Search bar */}
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Search by ID or custom email address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-white/5 text-xs text-white placeholder-slate-500 outline-none focus:border-neon-blue"
            />
            <Search className="absolute right-4 top-2.5 w-4 h-4 text-slate-500" />
          </div>

          {/* Table list */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px] border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-slate-400 font-semibold uppercase tracking-wider">
                  <th className="pb-3 pl-2">Client ID</th>
                  <th className="pb-3">Client Email</th>
                  <th className="pb-3 text-center">Tier</th>
                  <th className="pb-3 text-center">Invocations</th>
                  <th className="pb-3 text-right pr-2">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                {filterUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-white/5 transition-colors group">
                    <td className="py-3.5 pl-2 font-mono text-neon-blue">{u.id}</td>
                    <td className="py-3.5 max-w-[150px] truncate">{u.email}</td>
                    <td className="py-3.5 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${u.tier === "Enterprise" ? "bg-pink-500/10 text-neon-pink border border-neon-pink/20" : u.tier === "Nova Pro" ? "bg-neon-blue/10 text-neon-blue border border-neon-blue/20" : "bg-slate-800 text-slate-400"}`}>
                        {u.tier}
                      </span>
                    </td>
                    <td className="py-3.5 text-center font-mono font-medium">{u.conversions}</td>
                    <td className="py-3.5 text-right pr-2">
                      <button
                        onClick={() => handleToggleStatus(u.id)}
                        className={`text-[10px] font-semibold py-1 px-2.5 rounded-md border cursor-pointer ${u.status === "Active" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20" : "bg-slate-900 text-slate-400 border-white/5 hover:bg-slate-850"}`}
                      >
                        {u.status === "Active" ? "Active" : "Locked"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Live terminal console */}
        <div className="glass-panel p-6 rounded-3xl flex flex-col h-[340px] lg:h-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2 text-white">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <h3 className="font-display font-bold text-sm tracking-widest uppercase">System Micro-Logs</h3>
            </div>
            <button 
              onClick={() => setConsoleLogs([])}
              className="text-slate-500 hover:text-white p-1 hover:bg-white/5 rounded transition-colors"
              title="Clear Terminal Outputs"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1 bg-slate-950 rounded-xl p-3 border border-white/5 font-mono text-[9px] sm:text-[10px] text-slate-400 overflow-y-auto space-y-2 leading-relaxed selection:bg-neon-blue selection:text-slate-950">
            {consoleLogs.length === 0 ? (
              <p className="text-slate-600 italic">Console buffer is empty.</p>
            ) : (
              consoleLogs.map((log, idx) => {
                let colorClass = "text-slate-400";
                if (log.includes("[SYSTEM]")) colorClass = "text-neon-pink";
                if (log.includes("[SERVER]")) colorClass = "text-neon-blue";
                if (log.includes("[CONFIG]")) colorClass = "text-neon-purple animate-pulse";
                if (log.includes("[DATABASE]") || log.includes("[CACHE]")) colorClass = "text-amber-400";
                if (log.includes("[LICENSING]")) colorClass = "text-emerald-400";
                
                return (
                  <div key={idx} className={`${colorClass} break-all`}>
                    {log}
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>
    </main>
  );
}
