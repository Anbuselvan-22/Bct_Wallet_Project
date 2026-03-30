import { useState, useEffect } from "react";
import { Send, Receive, Swap, Bridge, Features } from "./components/index.js";

/* ─────────────────────────────────────────────────────────────────────────────
   GLOBAL STYLES
   ───────────────────────────────────────────────────────────────────────────── */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:      #050508;
  --bg1:     #0a0a10;
  --bg2:     #0f0f18;
  --bg3:     #16161f;
  --border:  rgba(255,255,255,0.06);
  --border2: rgba(255,255,255,0.10);
  --accent:  #00e5ff;
  --accent2: #7b61ff;
  --gold:    #f0c060;
  --green:   #00ff88;
  --red:     #ff4060;
  --text:    #e8e8f0;
  --text2:   #888899;
  --text3:   #444455;
  --mono:    'JetBrains Mono', monospace;
  --sans:    'Syne', sans-serif;
  --r:       6px;
  --r2:      12px;
}

html, body { height: 100%; }
body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--sans);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--bg1); }
::-webkit-scrollbar-thumb { background: var(--bg3); border-radius: 2px; }

/* ── Animations ── */
@keyframes fadeUp   { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
@keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
@keyframes floatUp  { from { opacity:0; transform:translateY(28px) scale(0.97); } to { opacity:1; transform:translateY(0) scale(1); } }
@keyframes pulse    { 0%,100% { box-shadow:0 0 0 0 rgba(0,229,255,.35); } 50% { box-shadow:0 0 0 7px rgba(0,229,255,0); } }
@keyframes spin     { to { transform:rotate(360deg); } }
@keyframes ticker   { from { transform:translateX(0); } to { transform:translateX(-50%); } }
@keyframes scanline { 0% { transform:translateY(-100%); } 100% { transform:translateY(100vh); } }
@keyframes gridPulse{ 0%,100% { opacity:.03; } 50% { opacity:.07; } }

.fade-up  { animation: fadeUp  .5s cubic-bezier(.16,1,.3,1) both; }
.fade-in  { animation: fadeIn  .4s ease both; }
.float-up { animation: floatUp .6s cubic-bezier(.16,1,.3,1) both; }

/* ── Shared components ── */
.panel {
  background: linear-gradient(135deg,rgba(255,255,255,.04) 0%,rgba(255,255,255,.01) 100%);
  border: 1px solid var(--border);
  border-radius: var(--r2);
  position: relative;
  overflow: hidden;
}
.panel::before {
  content:''; position:absolute; inset:0;
  background: linear-gradient(135deg,rgba(0,229,255,.03) 0%,transparent 60%);
  pointer-events:none;
}
.corner::after {
  content:''; position:absolute; top:0; left:0;
  width:40px; height:40px;
  border-top:1px solid var(--accent); border-left:1px solid var(--accent);
  border-radius:var(--r2) 0 0 0; opacity:.5;
}
.label {
  font-family: var(--mono); font-size:9px;
  letter-spacing:.15em; text-transform:uppercase; color:var(--text3);
}
.pill {
  display:inline-flex; align-items:center; gap:4px;
  padding:2px 8px; border-radius:100px;
  font-family:var(--mono); font-size:9px; font-weight:500; letter-spacing:.08em;
}
.pill-cyan   { background:rgba(0,229,255,.10); color:var(--accent);  border:1px solid rgba(0,229,255,.20); }
.pill-green  { background:rgba(0,255,136,.10); color:var(--green);   border:1px solid rgba(0,255,136,.20); }
.pill-red    { background:rgba(255,64,96,.10);  color:var(--red);     border:1px solid rgba(255,64,96,.20); }
.pill-gold   { background:rgba(240,192,96,.10); color:var(--gold);    border:1px solid rgba(240,192,96,.20); }
.pill-purple { background:rgba(123,97,255,.10); color:var(--accent2); border:1px solid rgba(123,97,255,.20); }
.pill-dim    { background:rgba(255,255,255,.05); color:var(--text2);  border:1px solid var(--border); }

.btn {
  font-family:var(--sans); font-weight:600; font-size:13px;
  cursor:pointer; border:none; outline:none;
  transition:all .15s cubic-bezier(.16,1,.3,1);
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
}
.btn:active { transform:scale(.97); }
.btn-primary {
  background:linear-gradient(135deg,var(--accent),#0090cc);
  color:#000; padding:12px 24px; border-radius:var(--r2);
  box-shadow:0 4px 24px rgba(0,229,255,.25);
}
.btn-primary:hover:not(:disabled) { box-shadow:0 4px 32px rgba(0,229,255,.45); filter:brightness(1.1); }
.btn-primary:disabled { opacity:.7; cursor:not-allowed; }
.btn-ghost {
  background:rgba(255,255,255,.04); color:var(--text2);
  border:1px solid var(--border2); padding:8px 16px; border-radius:var(--r);
}
.btn-ghost:hover { background:rgba(255,255,255,.08); color:var(--text); border-color:rgba(255,255,255,.15); }
.btn-danger {
  background:rgba(255,64,96,.08); color:var(--red);
  border:1px solid rgba(255,64,96,.2); padding:8px 16px; border-radius:var(--r);
}
.btn-danger:hover { background:rgba(255,64,96,.15); }
.btn-action {
  background:rgba(255,255,255,.04); border:1px solid var(--border);
  border-radius:var(--r2); padding:14px 0; flex:1; flex-direction:column; gap:6px;
}
.btn-action:hover { border-color:var(--accent); background:rgba(0,229,255,.05); }
.btn-google {
  width:100%; background:rgba(255,255,255,.05);
  border:1px solid rgba(255,255,255,.12); border-radius:var(--r2);
  padding:14px 20px; color:var(--text); font-family:var(--sans);
  font-size:14px; font-weight:600; cursor:pointer;
  transition:all .2s cubic-bezier(.16,1,.3,1);
  display:flex; align-items:center; justify-content:center; gap:12px;
}
.btn-google:hover:not(:disabled) {
  background:rgba(255,255,255,.09); border-color:rgba(255,255,255,.2);
  transform:translateY(-1px); box-shadow:0 8px 32px rgba(0,0,0,.3);
}
.btn-google:disabled { opacity:.7; cursor:not-allowed; }

.inp {
  width:100%; background:rgba(255,255,255,.03); border:1px solid var(--border2);
  border-radius:var(--r); color:var(--text); font-family:var(--mono);
  font-size:12px; padding:10px 14px; outline:none; transition:border-color .2s;
}
.inp:focus { border-color:rgba(0,229,255,.4); box-shadow:0 0 0 3px rgba(0,229,255,.08); }
.inp::placeholder { color:var(--text3); }
.inp-lg {
  width:100%; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.1);
  border-radius:10px; color:var(--text); font-family:var(--mono);
  font-size:13px; padding:14px 16px; outline:none; transition:all .2s;
}
.inp-lg:focus { border-color:rgba(0,229,255,.5); box-shadow:0 0 0 3px rgba(0,229,255,.1); background:rgba(255,255,255,.06); }
.inp-lg::placeholder { color:var(--text3); }

.tabs { display:flex; border-bottom:1px solid var(--border); }
.tab {
  flex:1; padding:12px 0; font-family:var(--mono); font-size:10px;
  letter-spacing:.1em; text-transform:uppercase; color:var(--text3);
  background:none; border:none; cursor:pointer;
  border-bottom:2px solid transparent; margin-bottom:-1px; transition:all .2s;
}
.tab:hover { color:var(--text2); }
.tab.active { color:var(--accent); border-bottom-color:var(--accent); }

.nav-item {
  display:flex; flex-direction:column; align-items:center; gap:4px;
  padding:10px 16px; border-radius:var(--r2); cursor:pointer;
  background:none; border:none; color:var(--text3);
  font-family:var(--mono); font-size:8px; letter-spacing:.12em; text-transform:uppercase;
  transition:all .2s cubic-bezier(.16,1,.3,1);
}
.nav-item:hover { color:var(--text2); background:rgba(255,255,255,.04); }
.nav-item.active { color:var(--accent); background:rgba(0,229,255,.08); }

.token-row {
  display:flex; align-items:center; gap:12px;
  padding:11px 16px; cursor:pointer; transition:background .15s;
}
.token-row:hover { background:rgba(255,255,255,.03); }

.tx-row {
  display:flex; align-items:center; gap:12px;
  padding:11px 16px; cursor:pointer; transition:background .15s;
  border-bottom:1px solid var(--border);
}
.tx-row:last-child { border-bottom:none; }
.tx-row:hover { background:rgba(255,255,255,.03); }

.hslot { height:16px; border-radius:3px; transition:all .4s; background:rgba(255,255,255,.05); }
.hslot.past    { background:rgba(123,97,255,.5); }
.hslot.current { background:var(--accent); box-shadow:0 0 8px var(--accent); }

.step {
  display:flex; align-items:flex-start; gap:14px; padding:14px 16px;
  border-radius:var(--r2); border:1px solid var(--border);
  background:rgba(255,255,255,.01); transition:all .4s cubic-bezier(.16,1,.3,1);
}
.step.done   { border-color:rgba(0,255,136,.2); background:rgba(0,255,136,.04); }
.step.active { border-color:rgba(0,229,255,.3); background:rgba(0,229,255,.06); box-shadow:0 0 20px rgba(0,229,255,.08); }
.step.waiting { opacity:.4; }
.step-dot {
  width:32px; height:32px; border-radius:50%; flex-shrink:0;
  display:flex; align-items:center; justify-content:center;
  border:1px solid var(--border2); background:var(--bg2);
  font-family:var(--mono); font-size:11px; color:var(--text3);
  transition:all .4s; margin-top:2px;
}
.step.done   .step-dot { background:rgba(0,255,136,.15); border-color:rgba(0,255,136,.4); color:var(--green); }
.step.active .step-dot { background:rgba(0,229,255,.15); border-color:var(--accent); animation:pulse 1.5s infinite; }

.abi-item {
  background:rgba(255,255,255,.02); border:1px solid var(--border);
  border-radius:var(--r); padding:10px 12px; transition:all .15s;
}
.abi-item:hover { border-color:var(--border2); background:rgba(255,255,255,.04); }

.stat-card {
  padding:16px; border-radius:var(--r2);
  background:rgba(255,255,255,.02); border:1px solid var(--border);
  transition:border-color .2s;
}
.stat-card:hover { border-color:var(--border2); }

.result-box {
  background:rgba(0,255,136,.04); border:1px solid rgba(0,255,136,.15);
  border-radius:var(--r); padding:12px 14px;
}

.ticker-wrap { overflow:hidden; border-top:1px solid var(--border); border-bottom:1px solid var(--border); }
.ticker-inner { display:flex; width:200%; animation:ticker 28s linear infinite; white-space:nowrap; }
.ticker-inner:hover { animation-play-state:paused; }

.grid-bg {
  position:fixed; inset:0; pointer-events:none;
  background-image:
    linear-gradient(rgba(0,229,255,.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(0,229,255,.04) 1px,transparent 1px);
  background-size:40px 40px;
  animation:gridPulse 4s ease-in-out infinite;
}
.scanline-fx {
  position:fixed; top:0; left:0; right:0; height:2px;
  background:linear-gradient(90deg,transparent,rgba(0,229,255,.15),transparent);
  animation:scanline 6s linear infinite; pointer-events:none; z-index:9999;
}

/* Login card */
.login-card {
  background:linear-gradient(160deg,rgba(15,15,28,.96) 0%,rgba(8,8,16,.98) 100%);
  border:1px solid rgba(255,255,255,.08); border-radius:24px;
  padding:44px 40px; width:100%; max-width:420px; position:relative; overflow:hidden;
  box-shadow:0 40px 80px rgba(0,0,0,.6),0 0 0 1px rgba(0,229,255,.05);
}
.login-card::before {
  content:''; position:absolute; top:-1px; left:10%; right:10%; height:1px;
  background:linear-gradient(90deg,transparent,rgba(0,229,255,.4),transparent);
}
.login-card::after {
  content:''; position:absolute; inset:0;
  background:radial-gradient(ellipse at 50% 0%,rgba(0,229,255,.04) 0%,transparent 60%);
  pointer-events:none;
}
.divider { flex:1; height:1px; background:var(--border2); }

@media (max-width:460px) {
  .login-card { padding:32px 20px; border-radius:16px; }
}
`;

/* ─────────────────────────────────────────────────────────────────────────────
   CONSTANTS & DATA  (all monetary values in INR, 1 USD ≈ ₹84.5)
   ───────────────────────────────────────────────────────────────────────────── */
const WALLET_ADDR  = "0x71C7656EC7ab88b098defB751B7401B5f6d8976F";
const CONTRACT_ADDR = "0x4A9Eb7B1b0A3d8F2c3E5D6A7B8C9D0E1F2A3B4C5";

const CONTRACT_ABI = [
  { type:"function", name:"getBalance", inputs:[],                                                           outputs:[{type:"uint256"}], stateMutability:"view"      },
  { type:"function", name:"deposit",    inputs:[],                                                           outputs:[],                stateMutability:"payable"    },
  { type:"function", name:"withdraw",   inputs:[{name:"amount",type:"uint256"}],                             outputs:[],                stateMutability:"nonpayable" },
  { type:"function", name:"transfer",   inputs:[{name:"to",type:"address"},{name:"amount",type:"uint256"}],  outputs:[{type:"bool"}],   stateMutability:"nonpayable" },
  { type:"event",    name:"Deposited",  inputs:[{name:"from",type:"address",indexed:true},{name:"amount",type:"uint256"}] },
  { type:"event",    name:"Withdrawn",  inputs:[{name:"to",  type:"address",indexed:true},{name:"amount",type:"uint256"}] },
];

const TOKENS = [
  { symbol:"ETH",  name:"Ethereum",  bal:"2.4817", val:"₹7,11,780", chg:"+4.32%", color:"#627eea", spark:[2,3,4,3,5,6,7] },
  { symbol:"USDC", name:"USD Coin",  bal:"1,200",  val:"₹1,01,400", chg:"+0.01%", color:"#2775CA", spark:[1,1,1,1,1,1,1] },
  { symbol:"LINK", name:"Chainlink", bal:"84.50",   val:"₹1,14,244", chg:"+6.24%", color:"#2A5ADA", spark:[3,4,3,5,4,6,7] },
  { symbol:"UNI",  name:"Uniswap",   bal:"32.10",   val:"₹16,329",   chg:"-2.11%", color:"#FF007A", spark:[7,5,6,4,5,3,4] },
  { symbol:"AAVE", name:"Aave",       bal:"5.80",    val:"₹53,911",   chg:"+3.80%", color:"#B6509E", spark:[2,3,4,5,5,6,7] },
];

const TRANSACTIONS = [
  { type:"in",  label:"Received ETH",    sub:"from 0x3f2…a81", amt:"+0.5000",  unit:"ETH",  time:"2m ago" },
  { type:"out", label:"Transfer",         sub:"to 0x44f…d92",   amt:"-0.1200",  unit:"ETH",  time:"1h ago" },
  { type:"in",  label:"USDC Transfer",   sub:"ERC-20 token",   amt:"+₹16,900", unit:"",     time:"3h ago" },
  { type:"out", label:"ETH → LINK Swap", sub:"Uniswap V3",     amt:"-0.0800",  unit:"ETH",  time:"Yesterday" },
  { type:"in",  label:"Contract Call",   sub:"EtherVault.sol", amt:"+0.2500",  unit:"ETH",  time:"2d ago" },
];

const LIFECYCLE_STAGES = [
  { id:"signed",    label:"Signed & Encoded",    desc:"Private key signature via EIP-155. RLP-encoded tx payload ready for broadcast.", col:"#444455" },
  { id:"broadcast", label:"Mempool Broadcast",   desc:"Submitted to Ethereum P2P network. Validators monitoring mempool for inclusion.", col:"#f0c060" },
  { id:"pending",   label:"Block Inclusion",     desc:"Selected by validator proposer. Bundled into a block at the current slot.",       col:"#f0c060" },
  { id:"confirmed", label:"Committee Attested",  desc:"128+ validators attested to block validity. 1 on-chain confirmation reached.",    col:"#00e5ff" },
  { id:"safe",      label:"Beacon Justified",    desc:"Checkpoint justified by beacon chain supermajority. Reorganization unlikely.",    col:"#7b61ff" },
  { id:"finalized", label:"Casper Finalized",    desc:"Epoch checkpoint finalized by Casper FFG. Transaction is permanently irreversible.", col:"#00ff88" },
];

/* ─────────────────────────────────────────────────────────────────────────────
   HELPERS
   ───────────────────────────────────────────────────────────────────────────── */
const shortAddr = (a) => a.slice(0, 8) + "…" + a.slice(-6);

function Spinner({ size = 14, color = "#000" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none"
      style={{ animation:"spin .8s linear infinite", flexShrink:0 }}>
      <circle cx="7" cy="7" r="5" stroke={color === "#000" ? "rgba(0,0,0,.3)" : "rgba(255,255,255,.2)"} strokeWidth="2"/>
      <path d="M7 2a5 5 0 0 1 5 5" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

function Sparkline({ data, color }) {
  const W = 56, H = 24, PAD = 2;
  const max = Math.max(...data), min = Math.min(...data), range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = PAD + i * ((W - PAD * 2) / (data.length - 1));
    const y = H - PAD - ((v - min) / range) * (H - PAD * 2);
    return `${x},${y}`;
  });
  const areaFill = [...pts, `${W - PAD},${H}`, `${PAD},${H}`].join(" ");
  const uid = color.replace("#", "");
  return (
    <svg width={W} height={H} overflow="visible">
      <defs>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity=".3"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polygon points={areaFill} fill={`url(#g${uid})`}/>
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   GOOGLE ICON
   ───────────────────────────────────────────────────────────────────────────── */
function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M17.64 9.2045C17.64 8.5663 17.5827 7.9527 17.4764 7.3636H9V10.845H13.8436C13.635 11.97 13.0009 12.9231 12.0477 13.5613V15.8195H14.9564C16.6582 14.2527 17.64 11.9454 17.64 9.2045Z" fill="#4285F4"/>
      <path d="M9 18C11.43 18 13.4673 17.1941 14.9564 15.8195L12.0477 13.5613C11.2418 14.1013 10.2109 14.4204 9 14.4204C6.65591 14.4204 4.67182 12.8372 3.96409 10.71H0.957275V13.0418C2.43818 15.9831 5.48182 18 9 18Z" fill="#34A853"/>
      <path d="M3.96409 10.71C3.78409 10.17 3.68182 9.5931 3.68182 9C3.68182 8.4068 3.78409 7.8299 3.96409 7.29V4.9581H0.957275C0.347727 6.1731 0 7.5477 0 9C0 10.4522 0.347727 11.8268 0.957275 13.0418L3.96409 10.71Z" fill="#FBBC05"/>
      <path d="M9 3.5795C10.3213 3.5795 11.5077 4.0336 12.4405 4.9254L15.0218 2.344C13.4632 0.8918 11.4259 0 9 0C5.48182 0 2.43818 2.0168 0.957275 4.9581L3.96409 7.29C4.67182 5.1627 6.65591 3.5795 9 3.5795Z" fill="#EA4335"/>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   TICKER
   ───────────────────────────────────────────────────────────────────────────── */
function Ticker() {
  const items = [...TOKENS, ...TOKENS].map((t, i) => (
    <span key={i} style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text2)",
      padding:"0 22px", display:"inline-flex", alignItems:"center", gap:8 }}>
      <span style={{ color:t.color, fontWeight:600 }}>{t.symbol}</span>
      <span style={{ color:"var(--text)" }}>{t.val}</span>
      <span style={{ color:t.chg.startsWith("-") ? "var(--red)" : "var(--green)" }}>{t.chg}</span>
      <span style={{ color:"var(--text3)" }}>·</span>
    </span>
  ));
  return (
    <div className="ticker-wrap" style={{ padding:"8px 0", background:"rgba(0,0,0,.3)" }}>
      <div className="ticker-inner">{items}{items}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   LOGIN SCREEN
   ───────────────────────────────────────────────────────────────────────────── */
function LoginScreen({ onLogin }) {
  const [mode,      setMode]      = useState("login"); // "login" | "signup"
  const [name,      setName]      = useState("");
  const [email,     setEmail]     = useState("");
  const [password,  setPassword]  = useState("");
  const [showPass,  setShowPass]  = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [gLoading,  setGLoading]  = useState(false);
  const [error,     setError]     = useState("");

  function switchMode(m) { setMode(m); setError(""); }

  async function handleSubmit() {
    if (!email.trim() || !password.trim()) { setError("Please fill in all required fields."); return; }
    if (mode === "signup" && !name.trim())  { setError("Full name is required."); return; }
    setError(""); setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    setLoading(false);
    onLogin({ name: name || email.split("@")[0], email, via:"email" });
  }

  async function handleGoogle() {
    setError(""); setGLoading(true);
    await new Promise(r => setTimeout(r, 1600));
    setGLoading(false);
    onLogin({ name:"Alex Johnson", email:"alex@gmail.com", via:"google" });
  }

  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      position:"relative", overflow:"hidden", padding:20 }}>
      <div className="grid-bg"/>
      <div className="scanline-fx"/>

      {/* ambient glows */}
      <div style={{ position:"absolute", top:"15%", left:"5%", width:500, height:500,
        background:"radial-gradient(circle,rgba(0,229,255,.05) 0%,transparent 70%)", pointerEvents:"none" }}/>
      <div style={{ position:"absolute", bottom:"15%", right:"5%", width:350, height:350,
        background:"radial-gradient(circle,rgba(123,97,255,.06) 0%,transparent 70%)", pointerEvents:"none" }}/>

      <div style={{ position:"relative", zIndex:1, width:"100%", maxWidth:440 }} className="float-up">

        {/* Brand header */}
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ display:"flex", justifyContent:"center", marginBottom:18 }}>
            <div style={{ width:56, height:56, position:"relative" }}>
              <div style={{ position:"absolute", inset:0, border:"1px solid rgba(0,229,255,.2)", borderRadius:14,
                background:"linear-gradient(135deg,rgba(0,229,255,.08),rgba(123,97,255,.08))" }}/>
              <div style={{ position:"absolute", inset:10, borderRadius:10,
                background:"linear-gradient(135deg,rgba(0,229,255,.15),rgba(123,97,255,.15))",
                display:"flex", alignItems:"center", justifyContent:"center",
                boxShadow:"0 0 28px rgba(0,229,255,.2)" }}>
                <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
                  <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke="var(--accent)" strokeWidth="1.2" fill="none" opacity=".5"/>
                  <circle cx="16" cy="16" r="4" fill="var(--accent)" opacity=".9"/>
                  <circle cx="16" cy="16" r="2" fill="white"/>
                </svg>
              </div>
            </div>
          </div>
          <div className="label" style={{ color:"var(--accent)", letterSpacing:".28em", marginBottom:8 }}>
            ETHERVAULT · V2.0
          </div>
          <h1 style={{ fontFamily:"var(--sans)", fontSize:"clamp(26px,5vw,34px)", fontWeight:800,
            letterSpacing:"-.02em", lineHeight:1.15,
            background:"linear-gradient(135deg,#fff 40%,rgba(0,229,255,.75))",
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h1>
          <p style={{ color:"var(--text3)", fontSize:12, fontFamily:"var(--mono)", marginTop:6 }}>
            {mode === "login"
              ? "Sign in to your Ethereum command center"
              : "Start your Web3 journey today"}
          </p>
        </div>

        {/* Card */}
        <div className="login-card">

          {/* Tab switcher */}
          <div style={{ display:"flex", background:"rgba(255,255,255,.04)", borderRadius:10,
            padding:4, marginBottom:28, border:"1px solid var(--border)" }}>
            {["login","signup"].map(m => (
              <button key={m} onClick={() => switchMode(m)}
                style={{ flex:1, padding:"9px", border:"none", cursor:"pointer", borderRadius:8,
                  fontFamily:"var(--mono)", fontSize:10, letterSpacing:".10em", textTransform:"uppercase",
                  fontWeight:600, transition:"all .2s",
                  background: mode === m ? "rgba(0,229,255,.12)" : "transparent",
                  color: mode === m ? "var(--accent)" : "var(--text3)",
                  boxShadow: mode === m ? "0 0 0 1px rgba(0,229,255,.25)" : "none" }}>
                {m === "login" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          {/* Google */}
          <button className="btn-google" onClick={handleGoogle} disabled={gLoading || loading}>
            {gLoading ? <Spinner size={18} color="var(--accent)"/> : <GoogleIcon/>}
            <span>{gLoading ? "Connecting to Google…" : "Continue with Google"}</span>
          </button>

          {/* Divider */}
          <div style={{ display:"flex", alignItems:"center", gap:12, margin:"20px 0" }}>
            <div className="divider"/>
            <span style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text3)",
              letterSpacing:".10em", whiteSpace:"nowrap" }}>or continue with email</span>
            <div className="divider"/>
          </div>

          {/* Fields */}
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {mode === "signup" && (
              <div>
                <div className="label" style={{ marginBottom:6 }}>Full Name</div>
                <input className="inp-lg" value={name} onChange={e => setName(e.target.value)}
                  placeholder="Alex Johnson" autoComplete="name"/>
              </div>
            )}
            <div>
              <div className="label" style={{ marginBottom:6 }}>Email Address</div>
              <input className="inp-lg" type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="alex@example.com" autoComplete="email"/>
            </div>
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                <div className="label">Password</div>
                {mode === "login" && (
                  <button style={{ background:"none", border:"none", cursor:"pointer",
                    fontFamily:"var(--mono)", fontSize:9, color:"var(--accent)", letterSpacing:".05em" }}>
                    Forgot password?
                  </button>
                )}
              </div>
              <div style={{ position:"relative" }}>
                <input className="inp-lg" type={showPass ? "text" : "password"} value={password}
                  onChange={e => setPassword(e.target.value)} placeholder="••••••••"
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  style={{ paddingRight:44 }}/>
                <button onClick={() => setShowPass(s => !s)}
                  style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)",
                    background:"none", border:"none", cursor:"pointer", color:"var(--text3)",
                    display:"flex", alignItems:"center", padding:0 }}>
                  {showPass
                    ? <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.2"/>
                        <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.2"/>
                        <path d="M2 2l12 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                      </svg>
                    : <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.2"/>
                        <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.2"/>
                      </svg>}
                </button>
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div style={{ marginTop:14, padding:"10px 14px", borderRadius:8,
              background:"rgba(255,64,96,.08)", border:"1px solid rgba(255,64,96,.2)",
              fontFamily:"var(--mono)", fontSize:11, color:"var(--red)", display:"flex", alignItems:"center", gap:8 }}>
              <span>⚠</span> {error}
            </div>
          )}

          {/* Submit */}
          <button className="btn btn-primary" onClick={handleSubmit} disabled={loading || gLoading}
            style={{ width:"100%", marginTop:20, padding:"15px", borderRadius:12, fontSize:14 }}>
            {loading
              ? <><Spinner size={14} color="#000"/> {mode === "login" ? "Signing in…" : "Creating account…"}</>
              : mode === "login" ? "Sign In →" : "Create Account →"}
          </button>

          {/* Switch mode */}
          <p style={{ textAlign:"center", marginTop:18, fontFamily:"var(--mono)", fontSize:10, color:"var(--text3)" }}>
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => switchMode(mode === "login" ? "signup" : "login")}
              style={{ background:"none", border:"none", cursor:"pointer", color:"var(--accent)",
                fontFamily:"var(--mono)", fontSize:10, fontWeight:600 }}>
              {mode === "login" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>

        <p style={{ textAlign:"center", marginTop:14, fontFamily:"var(--mono)", fontSize:9,
          color:"var(--text3)", letterSpacing:".08em" }}>
          🔒  256-BIT AES ENCRYPTION  ·  NON-CUSTODIAL  ·  INDIA COMPLIANT
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   CONNECT SCREEN
   ───────────────────────────────────────────────────────────────────────────── */
function ConnectScreen({ onConnect, user }) {
  const [loading, setLoading] = useState(false);

  async function handle() {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1300));
    onConnect();
  }

  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      position:"relative", overflow:"hidden" }}>
      <div className="grid-bg"/>
      <div className="scanline-fx"/>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-60%)",
        width:600, height:600,
        background:"radial-gradient(circle,rgba(0,229,255,.06) 0%,transparent 70%)", pointerEvents:"none" }}/>

      <div style={{ textAlign:"center", position:"relative", zIndex:1, padding:"0 24px" }} className="fade-up">

        {/* Logo */}
        <div style={{ display:"flex", justifyContent:"center", marginBottom:36 }}>
          <div style={{ width:76, height:76, position:"relative" }}>
            <div style={{ position:"absolute", inset:0, border:"1px solid rgba(0,229,255,.2)", borderRadius:20,
              background:"linear-gradient(135deg,rgba(0,229,255,.05),rgba(123,97,255,.05))" }}/>
            <div style={{ position:"absolute", inset:12, borderRadius:12,
              background:"linear-gradient(135deg,rgba(0,229,255,.15),rgba(123,97,255,.15))",
              display:"flex", alignItems:"center", justifyContent:"center",
              boxShadow:"0 0 40px rgba(0,229,255,.2)" }}>
              <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
                <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke="var(--accent)" strokeWidth="1.2" fill="none" opacity=".5"/>
                <path d="M16 8L24 12.5V21.5L16 26L8 21.5V12.5L16 8Z" fill="rgba(0,229,255,.1)"/>
                <circle cx="16" cy="16" r="4" fill="var(--accent)" opacity=".9"/>
                <circle cx="16" cy="16" r="2" fill="white"/>
              </svg>
            </div>
          </div>
        </div>

        {/* User greeting */}
        {user && (
          <div style={{ display:"flex", justifyContent:"center", marginBottom:20 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 16px",
              background:"rgba(0,255,136,.06)", border:"1px solid rgba(0,255,136,.15)", borderRadius:100 }}>
              <div style={{ width:26, height:26, borderRadius:"50%",
                background:"linear-gradient(135deg,rgba(0,229,255,.3),rgba(123,97,255,.3))",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontFamily:"var(--sans)", fontWeight:700, fontSize:11 }}>
                {user.name[0].toUpperCase()}
              </div>
              <span style={{ fontFamily:"var(--mono)", fontSize:11, color:"var(--green)" }}>
                Welcome back, {user.name.split(" ")[0]}
              </span>
              {user.via === "google" && <GoogleIcon/>}
            </div>
          </div>
        )}

        <div className="label" style={{ color:"var(--accent)", letterSpacing:".28em", marginBottom:8 }}>
          ETHERVAULT  ·  V2.0
        </div>
        <h1 style={{ fontFamily:"var(--sans)", fontSize:"clamp(32px,6vw,50px)", fontWeight:800,
          letterSpacing:"-.02em", lineHeight:1.1, marginBottom:12,
          background:"linear-gradient(135deg,#fff 30%,rgba(0,229,255,.8))",
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
          Your Ethereum<br/>Command Center
        </h1>
        <p style={{ color:"var(--text2)", fontSize:13, marginBottom:44, fontFamily:"var(--mono)", fontWeight:300 }}>
          PoS consensus · Smart contracts · Real-time analytics · ₹ INR
        </p>

        <div style={{ display:"flex", justifyContent:"center", gap:8, flexWrap:"wrap", marginBottom:44 }}>
          {["Wallet Dashboard","PoS Consensus","Smart Contracts","Tx Lifecycle"].map(f => (
            <span key={f} className="pill pill-dim">{f}</span>
          ))}
        </div>

        <button className="btn btn-primary" onClick={handle} disabled={loading}
          style={{ fontSize:15, padding:"16px 40px", borderRadius:14, width:"100%", maxWidth:320 }}>
          {loading
            ? <><Spinner size={16} color="#000"/> Connecting…</>
            : <>
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <rect x="1" y="4" width="16" height="11" rx="2" stroke="black" strokeWidth="1.4"/>
                  <path d="M13 9.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0z" fill="black"/>
                  <path d="M1 7.5h16" stroke="black" strokeWidth="1.4"/>
                </svg>
                Connect Wallet
              </>}
        </button>

        <p style={{ marginTop:18, fontFamily:"var(--mono)", fontSize:10, color:"var(--text3)", letterSpacing:".10em" }}>
          METAMASK  ·  WALLETCONNECT  ·  COINBASE WALLET
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   DASHBOARD TAB
   ───────────────────────────────────────────────────────────────────────────── */
function DashboardTab() {
  const [copied, setCopied] = useState(false);
  const [sub,    setSub]    = useState("tokens");
  const [showSend, setShowSend] = useState(false);
  const [showReceive, setShowReceive] = useState(false);
  const [showSwap, setShowSwap] = useState(false);
  const [showBridge, setShowBridge] = useState(false);
  const [notification, setNotification] = useState(null);
  
  // Dynamic state for balances and transactions
  const [tokenBalances, setTokenBalances] = useState({
    "ETH": "2.4817",
    "USDC": "1,200",
    "LINK": "84.50",
    "UNI": "32.10",
    "AAVE": "5.80",
    "WBTC": "0.025"
  });
  
  const [transactions, setTransactions] = useState([...TRANSACTIONS]);
  const [portfolioValue, setPortfolioValue] = useState("₹7,94,904");

  function copyAddr() {
    navigator.clipboard?.writeText(WALLET_ADDR);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function showNotification(message, type = "success") {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }

  function handleTransaction(transaction) {
    console.log("Transaction completed:", transaction);
    
    // Update balances based on transaction type
    if (transaction.type === "send") {
      const currentBalance = parseFloat(tokenBalances[transaction.token]);
      const newBalance = (currentBalance - parseFloat(transaction.amount)).toFixed(4);
      
      setTokenBalances(prev => ({
        ...prev,
        [transaction.token]: newBalance
      }));
      
      // Add to transactions
      const newTx = {
        type: "out",
        label: `Sent ${transaction.token}`,
        sub: `to ${transaction.recipient.slice(0, 8)}…${transaction.recipient.slice(-6)}`,
        amt: `-${transaction.amount}`,
        unit: transaction.token,
        time: "Just now",
        hash: transaction.txHash.slice(0, 10) + "…"
      };
      setTransactions(prev => [newTx, ...prev.slice(0, 9)]);
      
      // Update portfolio value (mock calculation)
      const oldValue = parseFloat(portfolioValue.replace(/[₹,]/g, ''));
      const tokenValue = transaction.token === "ETH" 
        ? parseFloat(transaction.amount) * 281740
        : parseFloat(transaction.amount) * 84.5;
      setPortfolioValue(`₹${(oldValue - tokenValue).toLocaleString('en-IN')}`);
      
      showNotification(`Successfully sent ${transaction.amount} ${transaction.token}!`, "success");
      
    } else if (transaction.type === "receive") {
      const currentBalance = parseFloat(tokenBalances[transaction.token]);
      const newBalance = (currentBalance + parseFloat(transaction.amount)).toFixed(4);
      
      setTokenBalances(prev => ({
        ...prev,
        [transaction.token]: newBalance
      }));
      
      // Add to transactions
      const newTx = {
        type: "in",
        label: `Received ${transaction.token}`,
        sub: `from ${transaction.sender?.slice(0, 8)}…${transaction.sender?.slice(-6) || "Unknown"}`,
        amt: `+${transaction.amount}`,
        unit: transaction.token,
        time: "Just now",
        hash: transaction.txHash.slice(0, 10) + "…"
      };
      setTransactions(prev => [newTx, ...prev.slice(0, 9)]);
      
      // Update portfolio value
      const oldValue = parseFloat(portfolioValue.replace(/[₹,]/g, ''));
      const tokenValue = transaction.token === "ETH" 
        ? parseFloat(transaction.amount) * 281740
        : parseFloat(transaction.amount) * 84.5;
      setPortfolioValue(`₹${(oldValue + tokenValue).toLocaleString('en-IN')}`);
      
      showNotification(`Successfully received ${transaction.amount} ${transaction.token}!`, "success");
      
    } else if (transaction.type === "swap") {
      // Update from token balance
      const fromBalance = parseFloat(tokenBalances[transaction.from]);
      const newFromBalance = (fromBalance - parseFloat(transaction.fromAmount)).toFixed(4);
      
      // Update to token balance
      const toBalance = parseFloat(tokenBalances[transaction.to]);
      const newToBalance = (toBalance + parseFloat(transaction.toAmount)).toFixed(4);
      
      setTokenBalances(prev => ({
        ...prev,
        [transaction.from]: newFromBalance,
        [transaction.to]: newToBalance
      }));
      
      // Add swap transaction
      const newTx = {
        type: "out",
        label: `${transaction.from} → ${transaction.to} Swap`,
        sub: "Uniswap V3",
        amt: `-${transaction.fromAmount}`,
        unit: transaction.from,
        time: "Just now",
        hash: transaction.txHash.slice(0, 10) + "…"
      };
      setTransactions(prev => [newTx, ...prev.slice(0, 9)]);
      
      showNotification(`Successfully swapped ${transaction.fromAmount} ${transaction.from} for ${transaction.toAmount} ${transaction.to}!`, "success");
      
    } else if (transaction.type === "bridge") {
      // For bridge, we reduce the balance (assets are in transit)
      const currentBalance = parseFloat(tokenBalances[transaction.token]);
      const newBalance = (currentBalance - parseFloat(transaction.amount)).toFixed(4);
      
      setTokenBalances(prev => ({
        ...prev,
        [transaction.token]: newBalance
      }));
      
      // Add bridge transaction
      const newTx = {
        type: "out",
        label: `Bridge to ${transaction.to}`,
        sub: `LayerZero Protocol`,
        amt: `-${transaction.amount}`,
        unit: transaction.token,
        time: "Just now",
        hash: transaction.txHash.slice(0, 10) + "…"
      };
      setTransactions(prev => [newTx, ...prev.slice(0, 9)]);
      
      showNotification(`Bridge initiated! ${transaction.amount} ${transaction.token} will arrive at ${transaction.to} shortly.`, "success");
    }
  }

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:16 }} className="fade-in">

      {/* ── Balance hero ── */}
      <div className="panel corner" style={{ padding:"28px 24px 24px" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:24 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:8, height:8, borderRadius:"50%", background:"var(--green)",
              boxShadow:"0 0 8px var(--green)", animation:"pulse 2s infinite" }}/>
            <span style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text2)" }}>
              {shortAddr(WALLET_ADDR)}
            </span>
            <button onClick={copyAddr} style={{ background:"none", border:"none", cursor:"pointer",
              color: copied ? "var(--green)" : "var(--text3)", display:"flex", alignItems:"center", transition:"color .2s" }}>
              {copied
                ? <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                : <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="4" y="4" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.1"/><path d="M2 8V2h6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/></svg>}
            </button>
          </div>
          <div style={{ display:"flex", gap:6 }}>
            <span className="pill pill-cyan">MAINNET</span>
            <span className="pill pill-gold">⬡ Ethereum</span>
          </div>
        </div>

        <div style={{ marginBottom:20 }}>
          <div className="label" style={{ marginBottom:8 }}>Total Portfolio Value</div>
          <div style={{ display:"flex", alignItems:"flex-end", gap:6, marginBottom:8 }}>
            <span style={{ fontFamily:"var(--sans)", fontSize:"clamp(38px,8vw,52px)", fontWeight:800,
              letterSpacing:"-.03em", lineHeight:1,
              background:"linear-gradient(135deg,#fff,rgba(0,229,255,.8))",
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
              {portfolioValue}
            </span>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
            <span style={{ fontFamily:"var(--mono)", fontSize:13, color:"var(--text2)" }}>{tokenBalances["ETH"]} ETH</span>
            <span className="pill pill-green">↑ +4.32% today</span>
            <span style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text3)" }}>+₹32,891</span>
          </div>
        </div>

        <div style={{ height:1, background:"linear-gradient(90deg,var(--accent),transparent)", opacity:.2, marginBottom:20 }}/>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:12 }}>
          {[
            { label:"Network",   value:"Ethereum", sub:"Mainnet" },
            { label:"Assets",    value:"5",        sub:"tokens"  },
            { label:"Gas Price", value:"12 gwei",  sub:"fast"    },
            { label:"ENS",       value:"vault.eth", sub:"resolved"},
          ].map(s => (
            <div key={s.label}>
              <div className="label" style={{ marginBottom:4 }}>{s.label}</div>
              <div style={{ fontFamily:"var(--mono)", fontSize:12, fontWeight:500, color:"var(--text)" }}>{s.value}</div>
              <div style={{ fontFamily:"var(--mono)", fontSize:9, color:"var(--text3)", marginTop:1 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Action buttons ── */}
      <div style={{ display:"flex", gap:10 }}>
        {[
          { label:"SEND",    icon:"↑", color:"var(--red)",    action: () => setShowSend(true) },
          { label:"RECEIVE", icon:"↓", color:"var(--green)",  action: () => setShowReceive(true) },
          { label:"SWAP",    icon:"⇄", color:"var(--accent)", action: () => setShowSwap(true) },
          { label:"BRIDGE",  icon:"⊕", color:"var(--gold)",   action: () => setShowBridge(true) },
        ].map(b => (
          <button key={b.label} className="btn btn-action" onClick={b.action} style={{ color:b.color }}>
            <span style={{ fontSize:18, fontWeight:700 }}>{b.icon}</span>
            <span style={{ fontFamily:"var(--mono)", fontSize:9, letterSpacing:".12em", fontWeight:500 }}>{b.label}</span>
          </button>
        ))}
      </div>

      {/* ── Portfolio / Activity ── */}
      <div className="panel" style={{ overflow:"hidden" }}>
        <div className="tabs">
          {["tokens","activity"].map(t => (
            <button key={t} className={`tab${sub === t ? " active" : ""}`} onClick={() => setSub(t)}>
              {t === "tokens" ? "Portfolio" : "Activity"}
            </button>
          ))}
        </div>

        {sub === "tokens" && (
          <div>
            {TOKENS.map((t, i) => {
              const balance = tokenBalances[t.symbol] || "0";
              const value = t.symbol === "ETH" 
                ? `₹${(parseFloat(balance || 0) * 281740).toLocaleString('en-IN')}`
                : `₹${(parseFloat(balance || 0) * 84.5).toLocaleString('en-IN')}`;
              
              return (
              <div key={t.symbol} className="token-row"
                style={{ borderBottom: i < TOKENS.length - 1 ? "1px solid var(--border)" : "none" }}>
                <div style={{ width:36, height:36, borderRadius:"50%", flexShrink:0,
                  background: t.color + "18", border:`1px solid ${t.color}33`,
                  display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <span style={{ color:t.color, fontSize:t.symbol === "ETH" ? 15 : 11, fontWeight:700 }}>
                    {t.symbol === "ETH" ? "Ξ" : t.symbol.slice(0, 2)}
                  </span>
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}>
                    <span style={{ fontFamily:"var(--sans)", fontSize:14, fontWeight:600 }}>{t.symbol}</span>
                    <span style={{ fontFamily:"var(--mono)", fontSize:13, fontWeight:500 }}>{value}</span>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text2)" }}>
                      {t.name} · {balance}
                    </span>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <Sparkline data={t.spark} color={t.color}/>
                      <span className={`pill ${t.chg.startsWith("-") ? "pill-red" : "pill-green"}`} style={{ fontSize:9 }}>
                        {t.chg}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )})}
          </div>
        )}

        {sub === "activity" && (
          <div>
            {transactions.map((tx, i) => (
              <div key={i} className="tx-row">
                <div style={{ width:36, height:36, borderRadius:"50%", flexShrink:0,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  background: tx.type === "in" ? "rgba(0,255,136,.1)" : "rgba(255,64,96,.1)" }}>
                  <span style={{ color: tx.type === "in" ? "var(--green)" : "var(--red)", fontSize:16, fontWeight:700 }}>
                    {tx.type === "in" ? "↓" : "↑"}
                  </span>
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}>
                    <span style={{ fontFamily:"var(--sans)", fontSize:13, fontWeight:600 }}>{tx.label}</span>
                    <span style={{ fontFamily:"var(--mono)", fontSize:13, fontWeight:600,
                      color: tx.type === "in" ? "var(--green)" : "var(--red)" }}>
                      {tx.amt} {tx.unit}
                    </span>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between" }}>
                    <span style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text2)" }}>{tx.sub}</span>
                    <span style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text3)" }}>{tx.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Send Modal */}
      {showSend && (
        <Send 
          onClose={() => setShowSend(false)} 
          onTransactionComplete={handleTransaction}
        />
      )}

      {/* Receive Modal */}
      {showReceive && (
        <Receive 
          onClose={() => setShowReceive(false)} 
          onTransactionComplete={handleTransaction}
        />
      )}

      {/* Swap Modal */}
      {showSwap && (
        <Swap 
          onClose={() => setShowSwap(false)} 
          onTransactionComplete={handleTransaction}
        />
      )}

      {/* Bridge Modal */}
      {showBridge && (
        <Bridge 
          onClose={() => setShowBridge(false)} 
          onTransactionComplete={handleTransaction}
        />
      )}

      {/* Success Notification */}
      {notification && (
        <div style={{
          position: "fixed",
          top: 20,
          right: 20,
          padding: "12px 16px",
          background: notification.type === "success" 
            ? "rgba(0,255,136,0.1)" 
            : "rgba(255,64,96,0.1)",
          border: `1px solid ${
            notification.type === "success" 
              ? "rgba(0,255,136,0.3)" 
              : "rgba(255,64,96,0.3)"
          }`,
          borderRadius: 8,
          color: notification.type === "success" ? "var(--green)" : "var(--red)",
          fontSize: 12,
          fontWeight: 500,
          fontFamily: "var(--mono)",
          zIndex: 10000,
          animation: "fadeUp 0.3s cubic-bezier(.16,1,.3,1)",
          boxShadow: `0 4px 12px ${
            notification.type === "success" 
              ? "rgba(0,255,136,0.2)" 
              : "rgba(255,64,96,0.2)"
          }`
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span>{notification.type === "success" ? "✓" : "⚠"}</span>
            <span>{notification.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   CONSENSUS TAB
   ───────────────────────────────────────────────────────────────────────────── */
function ConsensusTab() {
  const [epoch, setEpoch] = useState(245801);
  const [slot,  setSlot]  = useState(7865632);
  const [fin,   setFin]   = useState(7865600);
  const [part,  setPart]  = useState(98.7);

  useEffect(() => {
    const id = setInterval(() => {
      setSlot(s => {
        const n = s + 1;
        if (n % 32 === 0)  setEpoch(e => e + 1);
        if (n % 32 === 16) setFin(f => f + 32);
        setPart(+(96 + Math.random() * 4).toFixed(1));
        return n;
      });
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const inEpoch = slot % 32;
  const pct = Math.round((inEpoch / 32) * 100);

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:16 }} className="fade-in">

      {/* Epoch hero */}
      <div className="panel corner" style={{ padding:24 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
          <div>
            <div className="label" style={{ marginBottom:6 }}>Current Epoch</div>
            <div style={{ fontFamily:"var(--mono)", fontSize:36, fontWeight:600, letterSpacing:"-.02em", color:"var(--accent)",
              textShadow:"0 0 20px rgba(0,229,255,.5)" }}>
              {epoch.toLocaleString()}
            </div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div className="label" style={{ marginBottom:6 }}>Slot</div>
            <div style={{ fontFamily:"var(--mono)", fontSize:24, fontWeight:500, color:"var(--text)" }}>
              {slot.toLocaleString()}
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:6, justifyContent:"flex-end", marginTop:4 }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:"var(--green)", animation:"pulse 1.5s infinite" }}/>
              <span className="label" style={{ color:"var(--green)" }}>LIVE</span>
            </div>
          </div>
        </div>

        <div style={{ marginBottom:12 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
            <span className="label">Slot {inEpoch} / 32 in epoch</span>
            <span style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--accent)" }}>{pct}%</span>
          </div>
          <div style={{ height:4, borderRadius:2, background:"var(--bg3)", overflow:"hidden" }}>
            <div style={{ height:"100%", borderRadius:2, width:`${pct}%`,
              background:"linear-gradient(90deg,var(--accent2),var(--accent))",
              boxShadow:"0 0 8px var(--accent)", transition:"width 3.5s cubic-bezier(.16,1,.3,1)" }}/>
          </div>
        </div>

        <div style={{ display:"flex", gap:3 }}>
          {Array.from({ length:32 }).map((_, i) => (
            <div key={i} className={`hslot${i < inEpoch ? " past" : i === inEpoch ? " current" : ""}`} style={{ flex:1 }}/>
          ))}
        </div>
        <div className="label" style={{ marginTop:8, textAlign:"center" }}>Epoch slot heatmap  ·  12s per slot</div>
      </div>

      {/* Stats grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
        {[
          { label:"Finalized Slot",      value:fin.toLocaleString(),  color:"var(--green)",  sub:"checkpoint"          },
          { label:"Active Validators",   value:"982,450",             color:"var(--gold)",   sub:"staking 32 ETH each" },
          { label:"Participation Rate",  value:`${part}%`,            color:"var(--green)",  sub:"attestation rate"    },
          { label:"Finality Delay",      value:`${slot - fin} slots`, color:"var(--text2)",  sub:"~24 seconds"         },
          { label:"Total Staked",        value:"31.4M ETH",           color:"var(--accent)", sub:"32.0% of supply"     },
          { label:"Est. APR",            value:"3.82%",               color:"var(--gold)",   sub:"validator yield"     },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="label" style={{ marginBottom:8 }}>{s.label}</div>
            <div style={{ fontFamily:"var(--mono)", fontSize:21, fontWeight:600,
              color:s.color, letterSpacing:"-.01em" }}>{s.value}</div>
            <div className="label" style={{ marginTop:4, color:"var(--text3)" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* PoS explainer */}
      <div className="panel" style={{ padding:20 }}>
        <div className="label" style={{ marginBottom:16 }}>Ethereum Proof-of-Stake  ·  Consensus Mechanism</div>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {[
            { n:"01", title:"Validator Stake",      color:"var(--accent2)",
              desc:"32 ETH locked as collateral. Slashed for malicious behavior (double voting, surround voting)." },
            { n:"02", title:"Block Proposal",       color:"var(--accent)",
              desc:"RANDAO-based pseudo-random selection of a proposer each 12-second slot. VDF for bias-resistance." },
            { n:"03", title:"Committee Attestation", color:"var(--gold)",
              desc:"128 validators per committee vote on the head of the chain (LMD-GHOST fork choice rule)." },
            { n:"04", title:"Casper FFG Finality",  color:"var(--green)",
              desc:"Every epoch, a supermajority (2/3+) of validators vote on a checkpoint to finalize the chain." },
          ].map(s => (
            <div key={s.n} style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
              <span style={{ fontFamily:"var(--mono)", fontSize:11, fontWeight:600, color:s.color,
                flexShrink:0, minWidth:28 }}>{s.n}</span>
              <div>
                <div style={{ fontFamily:"var(--sans)", fontSize:13, fontWeight:600, marginBottom:3 }}>{s.title}</div>
                <div style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text2)", lineHeight:1.6, fontWeight:300 }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   CONTRACT TAB
   ───────────────────────────────────────────────────────────────────────────── */
function ContractTab() {
  const [abiOpen, setAbiOpen] = useState(false);
  const [fnTab,   setFnTab]   = useState("read");
  const [result,  setResult]  = useState(null);
  const [loading, setLoading] = useState(false);
  const [inputs,  setInputs]  = useState({ deposit:"", withdraw:"", toAddr:"", transferAmt:"" });

  const reads  = CONTRACT_ABI.filter(f => f.type === "function" && (f.stateMutability === "view" || f.stateMutability === "pure"));
  const writes = CONTRACT_ABI.filter(f => f.type === "function" && f.stateMutability !== "view" && f.stateMutability !== "pure");
  const events = CONTRACT_ABI.filter(f => f.type === "event");

  async function callRead(fn) {
    setLoading(true); setResult(null);
    await new Promise(r => setTimeout(r, 1300));
    setResult({ type:"read", fn:fn.name, raw:"2481700000000000000", fmt:"2.4817 ETH  ≈  ₹2,09,237", gas:"21,000" });
    setLoading(false);
  }
  async function callWrite(name) {
    setLoading(true); setResult(null);
    await new Promise(r => setTimeout(r, 1800));
    setResult({ type:"write", fn:name, tx:"0x" + Math.random().toString(16).slice(2, 18) + "…", gas:"48,231" });
    setLoading(false);
  }

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:16 }} className="fade-in">

      {/* Identity */}
      <div className="panel corner" style={{ padding:24 }}>
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:12, marginBottom:20 }}>
          <div>
            <div className="label" style={{ marginBottom:6 }}>Smart Contract</div>
            <div style={{ fontFamily:"var(--sans)", fontSize:20, fontWeight:700, marginBottom:6 }}>EtherVault.sol</div>
            <div style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text2)", wordBreak:"break-all", lineHeight:1.5 }}>
              {CONTRACT_ADDR}
            </div>
          </div>
          <span className="pill pill-green" style={{ flexShrink:0, marginTop:2 }}>✓ Verified</span>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
          {[
            { label:"Read",   val:reads.length,  color:"var(--green)"  },
            { label:"Write",  val:writes.length, color:"var(--gold)"   },
            { label:"Events", val:events.length, color:"var(--accent)" },
          ].map(s => (
            <div key={s.label} style={{ background:"rgba(255,255,255,.02)", border:"1px solid var(--border)",
              borderRadius:"var(--r)", padding:12, textAlign:"center" }}>
              <div style={{ fontFamily:"var(--mono)", fontSize:24, fontWeight:600, color:s.color }}>{s.val}</div>
              <div className="label" style={{ marginTop:4 }}>{s.label} functions</div>
            </div>
          ))}
        </div>
      </div>

      {/* ABI viewer */}
      <div className="panel" style={{ overflow:"hidden" }}>
        <button onClick={() => setAbiOpen(o => !o)}
          style={{ width:"100%", display:"flex", alignItems:"center", justifyContent:"space-between",
            padding:"16px 20px", background:"none", border:"none", cursor:"pointer", color:"var(--text)" }}>
          <span style={{ display:"flex", alignItems:"center", gap:8,
            fontFamily:"var(--sans)", fontSize:14, fontWeight:600 }}>
            Contract ABI
            <span className="label" style={{ color:"var(--accent)" }}>JSON Interface</span>
          </span>
          <span style={{ color:"var(--text3)", transform: abiOpen ? "rotate(180deg)" : "none",
            transition:"transform .2s", fontSize:12 }}>▼</span>
        </button>
        {abiOpen && (
          <div style={{ borderTop:"1px solid var(--border)", padding:"16px 20px",
            maxHeight:280, overflowY:"auto", display:"flex", flexDirection:"column", gap:8 }}>
            {CONTRACT_ABI.map((item, i) => (
              <div key={i} className="abi-item">
                <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap",
                  marginBottom: item.inputs?.length ? 6 : 0 }}>
                  <span className={`pill ${
                    item.type === "event" ? "pill-cyan" :
                    item.stateMutability === "view" ? "pill-green" :
                    item.stateMutability === "payable" ? "pill-gold" : "pill-purple"}`}>
                    {item.type === "event" ? "event" : item.stateMutability}
                  </span>
                  <span style={{ fontFamily:"var(--mono)", fontSize:12, fontWeight:500 }}>{item.name}</span>
                </div>
                {item.inputs?.length > 0 && (
                  <div style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text2)", lineHeight:1.6 }}>
                    ({item.inputs.map((inp, j) => (
                      <span key={j}>
                        {j > 0 && ", "}
                        <span style={{ color:"var(--accent2)" }}>{inp.type}</span>
                        {" "}<span style={{ color:"var(--text3)" }}>{inp.name}</span>
                      </span>
                    ))})
                    {item.outputs?.length > 0 && (
                      <> → <span style={{ color:"var(--green)" }}>{item.outputs.map(o => o.type).join(", ")}</span></>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interact */}
      <div className="panel" style={{ overflow:"hidden" }}>
        <div className="tabs">
          {["read","write"].map(t => (
            <button key={t} className={`tab${fnTab === t ? " active" : ""}`}
              onClick={() => { setFnTab(t); setResult(null); }}>
              {t === "read" ? "📖  Read Contract" : "✏️  Write Contract"}
            </button>
          ))}
        </div>
        <div style={{ padding:"16px 20px", display:"flex", flexDirection:"column", gap:12 }}>

          {fnTab === "read" && reads.map(fn => (
            <div key={fn.name} className="panel" style={{ padding:14 }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:4 }}>
                <span style={{ fontFamily:"var(--mono)", fontSize:12, fontWeight:500 }}>{fn.name}()</span>
                <button className="btn" onClick={() => callRead(fn)} disabled={loading}
                  style={{ padding:"5px 14px", borderRadius:6, fontSize:11,
                    background:"rgba(0,255,136,.1)", color:"var(--green)", border:"1px solid rgba(0,255,136,.2)" }}>
                  {loading ? "…" : "Call"}
                </button>
              </div>
              <span className="label" style={{ color:"var(--text3)" }}>
                Returns: {fn.outputs?.map(o => o.type).join(", ")}
              </span>
            </div>
          ))}

          {fnTab === "write" && (
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {/* deposit */}
              <div className="panel" style={{ padding:14, display:"flex", flexDirection:"column", gap:10 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ fontFamily:"var(--mono)", fontSize:12, fontWeight:500 }}>deposit()</span>
                  <span className="pill pill-gold">payable</span>
                </div>
                <input className="inp" value={inputs.deposit}
                  onChange={e => setInputs(p => ({...p, deposit:e.target.value}))} placeholder="Amount in ETH"/>
                <button className="btn" onClick={() => callWrite("deposit")} disabled={loading}
                  style={{ padding:10, borderRadius:8,
                    background:"rgba(240,192,96,.1)", color:"var(--gold)", border:"1px solid rgba(240,192,96,.2)" }}>
                  {loading ? "Broadcasting…" : "Send Transaction"}
                </button>
              </div>
              {/* withdraw */}
              <div className="panel" style={{ padding:14, display:"flex", flexDirection:"column", gap:10 }}>
                <span style={{ fontFamily:"var(--mono)", fontSize:12, fontWeight:500 }}>
                  withdraw(<span style={{ color:"var(--accent2)" }}>uint256</span> amount)
                </span>
                <input className="inp" value={inputs.withdraw}
                  onChange={e => setInputs(p => ({...p, withdraw:e.target.value}))} placeholder="Amount in wei"/>
                <button className="btn" onClick={() => callWrite("withdraw")} disabled={loading}
                  style={{ padding:10, borderRadius:8,
                    background:"rgba(240,192,96,.1)", color:"var(--gold)", border:"1px solid rgba(240,192,96,.2)" }}>
                  {loading ? "Broadcasting…" : "Send Transaction"}
                </button>
              </div>
              {/* transfer */}
              <div className="panel" style={{ padding:14, display:"flex", flexDirection:"column", gap:10 }}>
                <span style={{ fontFamily:"var(--mono)", fontSize:12, fontWeight:500 }}>
                  transfer(<span style={{ color:"var(--accent2)" }}>address</span> to,{" "}
                  <span style={{ color:"var(--accent2)" }}>uint256</span> amount)
                </span>
                <input className="inp" value={inputs.toAddr}
                  onChange={e => setInputs(p => ({...p, toAddr:e.target.value}))} placeholder="Recipient 0x…"/>
                <input className="inp" value={inputs.transferAmt}
                  onChange={e => setInputs(p => ({...p, transferAmt:e.target.value}))} placeholder="Amount in wei"/>
                <button className="btn" onClick={() => callWrite("transfer")} disabled={loading}
                  style={{ padding:10, borderRadius:8,
                    background:"rgba(240,192,96,.1)", color:"var(--gold)", border:"1px solid rgba(240,192,96,.2)" }}>
                  {loading ? "Broadcasting…" : "Send Transaction"}
                </button>
              </div>
            </div>
          )}

          {result && (
            <div className="result-box" style={{ animation:"fadeUp .3s cubic-bezier(.16,1,.3,1)" }}>
              <div className="label" style={{ color:"var(--green)", marginBottom:8 }}>
                ✓ Result  ·  {result.fn}()
              </div>
              {result.raw && (
                <>
                  <div style={{ fontFamily:"var(--mono)", fontSize:11, color:"var(--text)", wordBreak:"break-all", marginBottom:4 }}>{result.raw}</div>
                  <div style={{ fontFamily:"var(--mono)", fontSize:13, fontWeight:600, color:"var(--accent)", marginBottom:4 }}>{result.fmt}</div>
                </>
              )}
              {result.tx && (
                <>
                  <div className="label" style={{ marginBottom:4 }}>TX Hash</div>
                  <div style={{ fontFamily:"var(--mono)", fontSize:11, color:"var(--accent2)", wordBreak:"break-all", marginBottom:8 }}>{result.tx}</div>
                  <span className="pill pill-gold">⏳ Pending</span>
                </>
              )}
              <div className="label" style={{ marginTop:8, color:"var(--text3)" }}>Gas Used: {result.gas}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   LIFECYCLE TAB
   ───────────────────────────────────────────────────────────────────────────── */
function LifecycleTab() {
  const [active,  setActive]  = useState(-1);
  const [running, setRunning] = useState(false);
  const [hash,    setHash]    = useState("");
  const [times,   setTimes]   = useState({});

  function simulate() {
    if (running) return;
    setActive(-1); setRunning(true); setTimes({});
    setHash("0x" + Array.from({ length:40 }, () => Math.floor(Math.random() * 16).toString(16)).join("") + "…");
    [0, 900, 2000, 3600, 5500, 8800].forEach((d, i) => {
      setTimeout(() => {
        setActive(i);
        setTimes(t => ({ ...t, [LIFECYCLE_STAGES[i].id]: new Date().toLocaleTimeString("en", { hour12:false }) }));
        if (i === LIFECYCLE_STAGES.length - 1) setRunning(false);
      }, d);
    });
  }

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:16 }} className="fade-in">

      {/* Simulator card */}
      <div className="panel corner" style={{ padding:24 }}>
        <div className="label" style={{ marginBottom:8 }}>Transaction Lifecycle Simulator</div>
        <div style={{ fontFamily:"var(--sans)", fontSize:18, fontWeight:700, marginBottom:16 }}>
          Trace a tx from signature to finality
        </div>
        {hash && (
          <div style={{ background:"rgba(255,255,255,.02)", border:"1px solid var(--border)",
            borderRadius:"var(--r)", padding:"10px 14px", marginBottom:16 }}>
            <div className="label" style={{ marginBottom:4 }}>TX Hash</div>
            <div style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--accent2)", wordBreak:"break-all", lineHeight:1.6 }}>{hash}</div>
          </div>
        )}
        <button className="btn btn-primary" onClick={simulate} disabled={running}
          style={{ width:"100%", padding:14, borderRadius:12, fontSize:14 }}>
          {running
            ? <><Spinner size={14} color="#000"/> Simulating…</>
            : hash ? "↻  Simulate Again" : "▶  Simulate Transaction"}
        </button>
      </div>

      {/* Stage list */}
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {LIFECYCLE_STAGES.map((stage, i) => {
          const done    = i <= active && hash !== "";
          const current = i === active && running;
          const cls     = !hash ? "waiting" : done && !current && i < active ? "done" : current ? "active" : "waiting";
          return (
            <div key={stage.id} className={`step${cls === "done" ? " done" : cls === "active" ? " active" : cls === "waiting" && !hash ? " waiting" : ""}`}>
              <div className="step-dot">
                {done && !current && i < active
                  ? <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2.5 7l3.5 3.5 5.5-7" stroke="var(--green)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  : current
                    ? <div style={{ width:10, height:10, borderRadius:"50%", background:"var(--accent)", animation:"pulse 1s infinite" }}/>
                    : <span style={{ fontFamily:"var(--mono)", fontSize:11 }}>{String(i + 1).padStart(2, "0")}</span>}
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:4 }}>
                  <span style={{ fontFamily:"var(--sans)", fontSize:14, fontWeight:600,
                    color: done ? stage.col : "var(--text3)" }}>{stage.label}</span>
                  {current && <span className="pill pill-cyan" style={{ fontSize:9 }}>In Progress</span>}
                  {done && i < active && <span className="pill pill-green" style={{ fontSize:9 }}>Complete</span>}
                  {done && i === active && !running && i === LIFECYCLE_STAGES.length - 1 &&
                    <span className="pill pill-green" style={{ fontSize:9 }}>✓ Finalized</span>}
                  {times[stage.id] && <span className="label" style={{ color:"var(--text3)" }}>{times[stage.id]}</span>}
                </div>
                <div style={{ fontFamily:"var(--mono)", fontSize:10, color: done ? "var(--text2)" : "var(--text3)",
                  lineHeight:1.6, fontWeight:300 }}>{stage.desc}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Timing reference */}
      <div className="panel" style={{ padding:20 }}>
        <div className="label" style={{ marginBottom:14 }}>Real-World Timing Reference</div>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {[
            { from:"Broadcast",  to:"First Confirmation", time:"~12s",    note:"1 slot"    },
            { from:"Confirmed",  to:"Safe",               time:"~6.4 min",note:"~2 epochs" },
            { from:"Safe",       to:"Finalized",          time:"~6.4 min",note:"~2 epochs" },
            { from:"Broadcast",  to:"Finalized",          time:"~15 min", note:"end-to-end"},
          ].map(r => (
            <div key={r.from + r.to} style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
              padding:"8px 12px", borderRadius:"var(--r)", background:"rgba(255,255,255,.02)" }}>
              <div>
                <span style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text2)" }}>{r.from}</span>
                <span style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text3)", margin:"0 6px" }}>→</span>
                <span style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text2)" }}>{r.to}</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ fontFamily:"var(--mono)", fontSize:12, fontWeight:600, color:"var(--accent)" }}>{r.time}</span>
                <span className="label" style={{ color:"var(--text3)" }}>{r.note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   NAV CONFIG
   ───────────────────────────────────────────────────────────────────────────── */
const NAV_ITEMS = [
  {
    id:"dashboard", label:"WALLET",
    icon: <path d="M2 4h10M2 7h7M2 10h9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>,
  },
  {
    id:"consensus", label:"CONSENSUS",
    icon: <><circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M7 4.5v2.5l2 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></>,
  },
  {
    id:"contract", label:"CONTRACT",
    icon: <><rect x="2" y="1.5" width="10" height="11" rx="2" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M5 5.5h4M5 7.5h2.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/></>,
  },
  {
    id:"lifecycle", label:"LIFECYCLE",
    icon: <path d="M1.5 7h11M9 4l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>,
  },
  {
    id:"features", label:"FEATURES",
    icon: <><rect x="2" y="2" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M5 5h4M5 7h2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
            <circle cx="8" cy="8" r="1" fill="currentColor"/></>,
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   ROOT APP
   ───────────────────────────────────────────────────────────────────────────── */
export default function App() {
  // screen: "login" → "connect" → "app"
  const [screen, setScreen] = useState("login");
  const [user,   setUser]   = useState(null);
  const [tab,    setTab]    = useState("dashboard");

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <div className="grid-bg"/>
      <div className="scanline-fx"/>

      {screen === "login" && (
        <LoginScreen onLogin={u => { setUser(u); setScreen("connect"); }}/>
      )}

      {screen === "connect" && (
        <ConnectScreen user={user} onConnect={() => setScreen("app")}/>
      )}

      {screen === "app" && (
        <div style={{ minHeight:"100vh", paddingBottom:100 }}>

          {/* ── Top bar ── */}
          <div style={{ position:"sticky", top:0, zIndex:100,
            background:"rgba(5,5,8,.88)", backdropFilter:"blur(20px)",
            borderBottom:"1px solid var(--border)" }}>
            <div style={{maxWidth:480,margin:"0 auto",padding:"12px 16px",
                display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:28,height:28,borderRadius:8,
                    background:"linear-gradient(135deg,var(--primary-light),var(--accent))",
                    border:"1px solid var(--border2)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="4" fill="var(--primary)" opacity="0.9"/>
                      <path d="M12 2L22 7V17L12 22L2 17V7Z" stroke="var(--primary)" strokeWidth="1" fill="none" opacity="0.4"/>
                    </svg>
                  </div>
                  <span style={{fontFamily:"var(--display)",fontWeight:700,fontSize:15,letterSpacing:"-0.01em"}}>EtherVault</span>
                  <span className="pill pill-purple" style={{fontSize:8}}>V2</span>
                </div>
                {user && (
                  <div style={{ display:"flex", alignItems:"center", gap:6, marginLeft:4,
                    padding:"3px 10px", borderRadius:100,
                    background:"rgba(255,255,255,.05)", border:"1px solid var(--border)" }}>
                    <div style={{ width:18, height:18, borderRadius:"50%", flexShrink:0,
                      background:"linear-gradient(135deg,rgba(0,229,255,.3),rgba(123,97,255,.3))",
                      display:"flex", alignItems:"center", justifyContent:"center",
                      fontFamily:"var(--sans)", fontWeight:700, fontSize:9 }}>
                      {user.name[0].toUpperCase()}
                    </div>
                    <span style={{ fontFamily:"var(--mono)", fontSize:9, color:"var(--text2)" }}>
                      {user.name.split(" ")[0]}
                    </span>
                    {user.via === "google" && (
                      <span style={{ transform:"scale(.75)", display:"flex" }}><GoogleIcon/></span>
                    )}
                  </div>
                )}
              </div>

              <div style={{ display:"flex", gap:8 }}>
                <button className="btn btn-ghost" onClick={() => setScreen("connect")} style={{ padding:"6px 12px", fontSize:10 }}>
                  Wallet
                </button>
                <button className="btn btn-danger" onClick={() => { setUser(null); setScreen("login"); }}
                  style={{ padding:"6px 12px", fontSize:10 }}>
                  Log Out
                </button>
              </div>
            </div>
            <Ticker/>
          </div>

          {/* ── Page content ── */}
          <div style={{ maxWidth:480, margin:"0 auto", padding:"20px 16px" }}>
            {tab === "dashboard" && <DashboardTab key="d"/>}
            {tab === "consensus" && <ConsensusTab key="c"/>}
            {tab === "contract"  && <ContractTab  key="co"/>}
            {tab === "lifecycle" && <LifecycleTab key="l"/>}
            {tab === "features" && <Features key="f"/>}
          </div>

          {/* ── Bottom nav ── */}
          <div style={{ position:"fixed", bottom:0, left:0, right:0,
            display:"flex", justifyContent:"center", padding:"12px 16px 20px",
            background:"linear-gradient(to top,rgba(5,5,8,.98) 60%,transparent)",
            zIndex:100 }}>
            <nav style={{ display:"flex", gap:4,
              background:"rgba(15,15,24,.95)", backdropFilter:"blur(24px)",
              border:"1px solid var(--border2)", borderRadius:20, padding:6 }}>
              {NAV_ITEMS.map(n => (
                <button key={n.id} className={`nav-item${tab === n.id ? " active" : ""}`} onClick={() => setTab(n.id)}>
                  <svg width="18" height="18" viewBox="0 0 14 14" fill="none">{n.icon}</svg>
                  {n.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}