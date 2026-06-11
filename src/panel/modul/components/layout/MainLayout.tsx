import React, { useState, useEffect, useRef } from 'react';
import { Route, User } from '../../../../types';
import { Sidebar, NavigationItem } from './Sidebar';
import { Header } from './Header';
import { Footer } from '../../komponen/modul-footer'; interface MainLayoutProps { user: User; navigation: NavigationItem[]; activeItem?: string; onNavigate: (route: Route | 'modules') => void; children: React.ReactNode;
} export function MainLayout({ user, navigation, activeItem, onNavigate, children }: MainLayoutProps) { const [isSidebarOpen, setIsSidebarOpen] = useState(false); const mainRef = useRef<HTMLElement>(null); useEffect(() => { if (mainRef.current) { mainRef.current.scrollTo(0, 0); } }, [activeItem]); return ( <div className="min-h-screen bg-slate-50 flex h-screen overflow-hidden"> <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} navigation={navigation} activeItem={activeItem} onNavigate={onNavigate} /> {/* Main Content */} <div className="flex-1 flex flex-col min-w-0 overflow-hidden h-full"> <Header user={user} onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} title={activeItem} onNavigate={onNavigate} /> {/* Dynamic Content */} <main ref={mainRef} className="flex-1 overflow-y-auto px-3 sm:px-8 py-4 sm:py-6 bg-slate-50 scroll-smooth"> <div className="w-full min-h-full pb-6 sm:pb-8 flex flex-col"> {children} </div> </main> <Footer /> </div> </div> );
}

