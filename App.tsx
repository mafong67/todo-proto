
import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Auth from './pages/Auth';
import { Shield, User as UserIcon, LogOut, CheckCircle2, Layout, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from './lib/utils';

const Navbar: React.FC = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/';

  if (isAuthPage) return null;

  return (
    <nav className="hidden md:block fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-zinc-800 safe-top">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center gap-2 group">
          <Shield className="text-accent group-hover:rotate-12 transition-transform" size={24} strokeWidth={2.5} />
          <span className="font-black text-xl tracking-tighter uppercase">Lockd</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/profile" className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white transition-all group">
            <UserIcon size={20} className="group-hover:scale-110 transition-transform" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

const Profile: React.FC = () => {
  return (
    <div className="min-h-screen bg-background safe-top safe-pb-nav">
      <div className="max-w-md mx-auto px-6 py-12">
        <div className="flex flex-col items-center gap-6 text-center mb-12">
          <div className="w-28 h-28 bg-zinc-900 rounded-[40px] border border-zinc-800 flex items-center justify-center shadow-2xl">
            <UserIcon size={48} className="text-zinc-600" />
          </div>
          <div className="space-y-1">
            <h2 className="text-3xl font-black tracking-tight">Mason</h2>
            <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Elite Member since 2024</p>
          </div>
        </div>

        <div className="space-y-8">
           <div className="space-y-3">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-600 px-2">Account Control</h3>
              <div className="bg-card rounded-3xl border border-zinc-800 overflow-hidden divide-y divide-zinc-800">
                <div className="p-5 flex items-center justify-between">
                  <span className="font-bold text-sm">Haptic Feedback</span>
                  <div className="w-12 h-7 bg-accent rounded-full relative">
                    <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full shadow-lg" />
                  </div>
                </div>
                <div className="p-5 flex items-center justify-between">
                  <span className="font-bold text-sm">Dark Mode (Forced)</span>
                  <div className="w-12 h-7 bg-zinc-800 rounded-full relative opacity-50">
                    <div className="absolute right-1 top-1 w-5 h-5 bg-zinc-500 rounded-full" />
                  </div>
                </div>
              </div>
           </div>

           <Link to="/" className="w-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-red-500 font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-3 text-base">
             <LogOut size={20} />
             Secure Log Out
           </Link>
        </div>
      </div>
    </div>
  );
};

const MobileNav: React.FC = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/';
  
  if (isAuthPage) return null;

  const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => {
    const isActive = location.pathname === to;
    return (
      <Link to={to} className={cn(
        "flex flex-col items-center gap-1.5 transition-all relative py-2 px-6",
        isActive ? "text-accent" : "text-zinc-500"
      )}>
        <Icon size={22} strokeWidth={isActive ? 3 : 2} />
        <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
        {isActive && (
          <motion.div 
            layoutId="active-pill"
            className="absolute -top-1 w-12 h-0.5 bg-accent rounded-full"
          />
        )}
      </Link>
    );
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[60] safe-bottom bg-background/80 backdrop-blur-2xl border-t border-zinc-800/50 px-6 pt-3 pb-2 flex items-center justify-around">
      <NavItem to="/dashboard" icon={Layout} label="Board" />
      <div className="w-14" /> {/* Spacer for FAB */}
      <NavItem to="/profile" icon={UserIcon} label="Profile" />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      <MobileNav />
    </Router>
  );
};

export default App;
