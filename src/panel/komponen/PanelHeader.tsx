import React, { useState, useRef, useEffect } from 'react';
import { User } from '../../types';
import { LogOut, Settings, MessageSquare, CalendarCheck } from 'lucide-react';

interface PanelHeaderProps {
  user: User;
  onLogout: () => void;
  onOpenNotifications: () => void;
  onOpenSettings: (tab?: string) => void;
  unreadCount: number;
  theme: string;
}

export function PanelHeader({ user, onLogout, onOpenNotifications, onOpenSettings, unreadCount, theme }: PanelHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getThemeBg = () => {
    switch (theme) {
      case 'slate': return 'bg-slate-800';
      case 'emerald': return 'bg-emerald-500';
      case 'rose': return 'bg-rose-500';
      case 'blue': return 'bg-sky-500';
      default: return 'bg-indigo-600';
    }
  };

  return (
    <header className="h-16 sm:h-20 bg-white flex items-center justify-between px-4 sm:px-12 md:px-16 lg:px-24 w-full sticky top-0 z-50 shrink-0 shadow-sm relative">
      <div className="flex items-center gap-2 sm:gap-3">
        <div className={`w-8 h-8 sm:w-10 sm:h-10 ${getThemeBg()} rounded-xl flex items-center justify-center text-white font-bold text-lg sm:text-xl tracking-tighter shadow-sm transition-colors duration-300`}>G</div>
        <div className="flex flex-col justify-center">
          <span className="text-sm sm:text-base font-semibold tracking-tight text-slate-700 leading-tight truncate">Global Management</span>
          <span className="text-[8px] sm:text-[11px] font-light text-slate-500 uppercase tracking-[0.2em] sm:tracking-[0.28em] leading-none mt-0.5 sm:mt-1">Gateway</span>
        </div>
      </div>
      
      <div className="flex items-center gap-2 sm:gap-3 relative" ref={menuRef}>
        <div className="text-right hidden sm:flex flex-col justify-center h-10">
          <div className="text-sm font-bold text-slate-700 leading-tight">{user.name}</div>
          <div className="text-xs text-slate-500 leading-none mt-0.5">{user.role}</div>
        </div>
        
        <div className="relative">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="relative focus:outline-hidden transition-transform hover:scale-105 active:scale-95 duration-200 cursor-pointer"
            title="Menu Profil"
          >
            <img 
              src={user.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=4f46e5&color=fff`} 
              alt="User avatar" 
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow-sm block"
            />
            {/* Solitary red circle indicator on the top-right of the avatar */}
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-500 rounded-full"></span>
          </button>
          
          {isMenuOpen && (
            <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-lg py-2 z-50 flex flex-col outline-none">
              <button 
                onClick={() => { setIsMenuOpen(false); onOpenSettings('account'); }}
                className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Settings className="w-4 h-4" />
                <span>Pengaturan</span>
              </button>
              <button 
                onClick={() => { setIsMenuOpen(false); onOpenSettings('chat'); }}
                className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat Sistem</span>
              </button>
              <button 
                onClick={() => { setIsMenuOpen(false); onOpenSettings('attendance'); }}
                className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Absensi Sentral</span>
              </button>
              <div className="h-px bg-slate-100 my-1"></div>
              <button 
                onClick={() => { setIsMenuOpen(false); onLogout(); }}
                className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar Aplikasi</span>
              </button>
            </div>
          )}
        </div>
        
        <button 
          onClick={onLogout} 
          className="p-1.5 sm:p-2 text-slate-400 hover:text-red-500 transition-colors bg-white rounded-lg hover:bg-red-50 hidden sm:block cursor-pointer outline-none" 
          title="Keluar"
        >
           <LogOut className="w-4 h-4 sm:w-5 sm:h-5"/>
        </button>
      </div>
    </header>
  );
} 