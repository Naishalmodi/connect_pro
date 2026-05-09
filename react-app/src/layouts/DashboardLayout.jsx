import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '../utils/cn';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
  { name: 'Scan', href: '/scan', icon: 'fit_screen' },
  { name: 'Directory', href: '/directory', icon: 'contact_page' },
];

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-md h-16 bg-surface dark:bg-surface-dim shadow-[0px_4px_12px_rgba(26,43,60,0.08)]">
        <div className="flex items-center gap-sm">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-sm text-primary transition-all duration-200 active:scale-95"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1 className="font-h2 text-h2 font-bold text-primary">ConnectPro</h1>
        </div>
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-outline-variant">
          <img 
            alt="User Profile" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCnGBINcZUeX-SaWLd0lB-p2lJrcrhyANcD8u0RajIBv4bweOZBsF1480KPGCwdLN5VAiX_mCYtXjm96ccruswniE6iWY0ujvH6s4bpIBkDXoIaek2bnhnFYhEJdIo4DWRu10FPXUX-3Jpzqwztwh4rqWRt_ilyPwvrokjWUYTuJ3bRlJuy-jU7XiwAaY2Sui4kZW-LhRFvv7v4nTe1Dln7sqar-pRj2tZM3PhTjN73hDRLv7yd45WEuuCFgQJz14EjQQYITVSuSE"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 mt-16 mb-20 px-margin py-lg max-w-2xl mx-auto w-full">
        {children}
      </main>

      {/* Bottom Navigation (Mobile) */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-md py-xs pb-safe bg-surface border-t border-outline-variant shadow-[0px_-4px_12px_rgba(26,43,60,0.08)]">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={cn(
                "flex flex-col items-center justify-center px-4 py-1 transition-all duration-200 active:scale-90",
                isActive 
                  ? "bg-secondary-container text-on-secondary-container rounded-full" 
                  : "text-on-surface-variant hover:bg-surface-container-high rounded-full"
              )}
            >
              <span 
                className="material-symbols-outlined"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="font-label-caps text-label-caps">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* FAB - Global Scan Action (Mobile) */}
      {location.pathname !== '/scan' && (
        <NavLink
          to="/scan"
          className="fixed bottom-24 right-6 w-14 h-14 bg-secondary text-on-secondary rounded-full flex items-center justify-center shadow-lg transition-all duration-200 active:scale-90 z-40 md:hidden"
        >
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            photo_camera
          </span>
        </NavLink>
      )}
    </div>
  );
}
