import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Activity, BookOpen, ChevronDown, CircleUserRound, Crown, Home, Menu, Settings, Swords, X } from "lucide-react";
import { useState } from "react";

const links = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/play", label: "Play game", icon: Swords },
  { to: "/lessons", label: "Lessons", icon: BookOpen },
  { to: "/stats", label: "Statistics", icon: Activity },
  { to: "/leaderboard", label: "Leaderboard", icon: Crown },
];
const titles: Record<string,string> = { "/":"Home", "/play":"Play game", "/game":"Game", "/lessons":"Lessons", "/stats":"Statistics", "/leaderboard":"Leaderboard", "/settings":"Settings", "/profile":"Profile" };

export default function AppLayout() {
  const [open,setOpen]=useState(false);
  const location=useLocation();
  const title=titles[location.pathname] || "Easychess";
  return <div className="min-h-screen bg-[#f7f8fa] text-slate-900">
    {open && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" onClick={()=>setOpen(false)} />}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[258px] flex-col border-r border-slate-200 bg-white px-5 py-6 transition-transform lg:translate-x-0 ${open?"translate-x-0":"-translate-x-full"}`}>
      <div className="mb-10 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-3" onClick={()=>setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-xl text-lime-300">♞</span>
          <span className="text-xl font-extrabold tracking-tight">Easy<span className="text-blue-600">chess</span></span>
        </NavLink>
        <button className="icon-button lg:hidden" onClick={()=>setOpen(false)}><X size={18}/></button>
      </div>
      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Menu</p>
      <nav className="space-y-1">{links.map(({to,label,icon:Icon,end})=><NavLink key={to} to={to} end={end} onClick={()=>setOpen(false)} className={({isActive})=>`nav-link ${isActive?"nav-link-active":""}`}><Icon size={18}/><span>{label}</span></NavLink>)}</nav>
      <div className="mt-auto space-y-1 border-t border-slate-100 pt-4">
        <NavLink to="/profile" onClick={()=>setOpen(false)} className="nav-link"><CircleUserRound size={18}/>Profile</NavLink>
        <NavLink to="/settings" onClick={()=>setOpen(false)} className="nav-link"><Settings size={18}/>Settings</NavLink>
        <div className="mt-5 rounded-2xl bg-slate-900 p-4 text-white"><div className="mb-2 flex items-center gap-2 text-lime-300"><Crown size={16}/><span className="text-xs font-bold">KEEP IMPROVING</span></div><p className="text-sm font-semibold">One move at a time.</p><p className="mt-1 text-xs text-slate-400">Practice makes progress.</p></div>
      </div>
    </aside>
    <div className="min-h-screen lg:pl-[258px]">
      <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur md:px-8">
        <div className="flex items-center gap-3"><button className="icon-button lg:hidden" onClick={()=>setOpen(true)}><Menu size={19}/></button><div><p className="text-xs text-slate-400">Easychess</p><h1 className="text-lg font-bold">{title}</h1></div></div>
        <NavLink to="/profile" className="flex items-center gap-2 rounded-full border border-slate-200 py-1.5 pl-1.5 pr-3 hover:bg-slate-50"><span className="grid h-8 w-8 place-items-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">J</span><span className="hidden text-sm font-semibold sm:block">Player</span><ChevronDown size={14} className="text-slate-400"/></NavLink>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-7 md:px-8 md:py-9"><Outlet /></main>
      <footer className="px-8 pb-7 text-center text-xs text-slate-400">Easychess · Play. Learn. Improve.</footer>
    </div>
  </div>;
}