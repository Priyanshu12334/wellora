import React, { useState, useEffect, useCallback } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import { Home, Droplets, Moon, Smile, MessageCircle, BarChart3, Settings, HeartPulse, Menu, FileText, Apple, PanelLeft } from 'lucide-react';

const SIDEBAR_STORAGE_KEY = 'welloraSidebarCollapsed';

const getInitialCollapsed = () => {
  try {
    return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
};

const Layout = () => {
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(getInitialCollapsed);
  const [tooltip, setTooltip] = useState(null);
  const location = useLocation();
  const currentPath = location?.pathname || '';
  const isMoreActive = ['/mood', '/analytics', '/medical-reports', '/settings', '/nutrition'].includes(currentPath);

  const closeMoreMenu = () => setIsMoreMenuOpen(false);

  const toggleSidebar = useCallback(() => {
    setTooltip(null);
    setIsCollapsed((prev) => !prev);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(isCollapsed));
    } catch {
      // Ignore storage errors (e.g., private mode or blocked storage)
    }
  }, [isCollapsed]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        const tag = e.target?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) {
          return;
        }
        if (window.matchMedia('(min-width: 1024px)').matches) {
          e.preventDefault();
          toggleSidebar();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleSidebar]);

  const showTooltip = useCallback((label, element) => {
    if (!element) return;
    const rect = element.getBoundingClientRect();
    setTooltip({
      label,
      top: rect.top + rect.height / 2,
      left: rect.right + 12,
    });
  }, []);

  const hideTooltip = useCallback(() => {
    setTooltip(null);
  }, []);

  return (
    <>
      <div className="flex h-dvh bg-background overflow-hidden">
        {/* Desktop Sidebar */}
        <aside
          className={`hidden md:flex flex-col bg-sky-600 rounded-none shadow-none border-r border-white/10 h-dvh sticky top-0 left-0 shrink-0 z-10 overflow-hidden transition-[width] duration-300 ease-in-out motion-reduce:transition-none w-64 ${
            isCollapsed ? 'lg:w-[72px]' : 'lg:w-64'
          }`}
        >
          <div
            className={`flex items-center shrink-0 text-white ${
              isCollapsed ? 'justify-between gap-2 px-4 pt-6 pb-4 lg:flex-col lg:justify-center lg:gap-3 lg:px-2 lg:pt-5 lg:pb-3' : 'justify-between gap-2 px-4 pt-6 pb-4'
            }`}
          >
            <div className={`flex items-center min-w-0 ${isCollapsed ? 'gap-2.5 lg:gap-0' : 'gap-2.5'}`}>
              <HeartPulse className="w-6 h-6 shrink-0" />
              <h1
                className={`text-xl font-bold tracking-tight text-white whitespace-nowrap overflow-hidden transition-opacity duration-200 motion-reduce:transition-none ${
                  isCollapsed ? 'lg:opacity-0 lg:w-0' : 'opacity-100'
                }`}
              >
                Wellora
              </h1>
            </div>
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!isCollapsed}
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="group hidden lg:inline-flex items-center justify-center h-8 w-8 rounded-lg bg-transparent text-white/90 hover:text-white hover:bg-slate-800/60 border-0 shadow-none ring-0 transition-colors duration-150 motion-reduce:transition-none shrink-0 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-slate-600"
            >
              <PanelLeft className="h-5 w-5 text-white/90 group-hover:text-white" strokeWidth={1.5} />
            </button>
          </div>
          
          <nav className="flex-1 min-h-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden space-y-2.5 px-3 py-2">
            <NavItem to="/dashboard" icon={<Home />} label="Dashboard" isCollapsed={isCollapsed} onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />
            <NavItem to="/hydration" icon={<Droplets />} label="Hydration" isCollapsed={isCollapsed} onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />
            <NavItem to="/sleep" icon={<Moon />} label="Sleep" isCollapsed={isCollapsed} onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />
            <NavItem to="/mood" icon={<Smile />} label="Mood" isCollapsed={isCollapsed} onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />
            <NavItem to="/nutrition" icon={<Apple />} label="Nutrition Coach" isCollapsed={isCollapsed} onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />
            <NavItem to="/ai-chat" icon={<MessageCircle />} label="AI Health Assistant" isCollapsed={isCollapsed} onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />
            <NavItem to="/analytics" icon={<BarChart3 />} label="Health Analytics" isCollapsed={isCollapsed} onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />
            <NavItem to="/medical-reports" icon={<FileText />} label="Medical Report Simplifier" isCollapsed={isCollapsed} onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />
          </nav>
          
          <div className="mt-auto shrink-0 px-3 pt-2 pb-5">
            <NavItem to="/settings" icon={<Settings />} label="Settings" isCollapsed={isCollapsed} onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />
          </div>
        </aside>

        {isCollapsed && tooltip && (
          <div
            role="tooltip"
            aria-hidden="true"
            style={{ top: tooltip.top, left: tooltip.left }}
            className="hidden lg:block fixed -translate-y-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded-md shadow-md whitespace-nowrap pointer-events-none z-50"
          >
            {tooltip.label}
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 relative overflow-y-auto pb-20 md:pb-0 h-full">
          <div className="max-w-5xl mx-auto w-full p-4 md:p-8 min-h-full flex flex-col">
            <Outlet />
          </div>
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 w-full glass-card rounded-t-4xl rounded-b-none border-x-0 border-b-0 p-2 z-50 flex justify-around items-center">
          <MobileNavItem to="/dashboard" icon={<Home />} label="Home" onClick={closeMoreMenu} />
          <MobileNavItem to="/hydration" icon={<Droplets />} label="Water" onClick={closeMoreMenu} />
          <MobileNavItem to="/ai-chat" icon={<MessageCircle />} label="AI" isCenter onClick={closeMoreMenu} />
          <MobileNavItem to="/sleep" icon={<Moon />} label="Sleep" onClick={closeMoreMenu} />
          <button 
            onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
            className={`flex flex-col items-center justify-center p-2 transition-all duration-300 ${
              isMoreActive || isMoreMenuOpen ? 'text-sky-600 dark:text-sky-600 transform -translate-y-1' : 'text-text-secondary'
            }`}
          >
            <Menu className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-medium mt-1">More</span>
          </button>
        </nav>

        {/* Mobile More Menu Popup */}
        {isMoreMenuOpen && (
          <div className="md:hidden fixed inset-0 z-40" onClick={closeMoreMenu}>
            <div 
              className="absolute bottom-20 right-4 w-48 bg-card border border-border-color shadow-lg rounded-2xl p-2 flex flex-col gap-1"
              onClick={e => e.stopPropagation()}
            >
              <SimpleMoreMenuItem 
                to="/mood" 
                icon={<Smile />} 
                label="Mood" 
                onClick={closeMoreMenu} 
                isActive={currentPath === '/mood'} 
              />
              <SimpleMoreMenuItem 
                to="/nutrition" 
                icon={<Apple />} 
                label="Nutrition Coach" 
                onClick={closeMoreMenu} 
                isActive={currentPath === '/nutrition'} 
              />
              <SimpleMoreMenuItem 
                to="/analytics" 
                icon={<BarChart3 />} 
                label="Health Analytics" 
                onClick={closeMoreMenu} 
                isActive={currentPath === '/analytics'} 
              />
              <SimpleMoreMenuItem 
                to="/medical-reports" 
                icon={<FileText />} 
                label="Medical Report Simplifier" 
                onClick={closeMoreMenu} 
                isActive={currentPath === '/medical-reports'} 
              />
              <SimpleMoreMenuItem 
                to="/settings" 
                icon={<Settings />} 
                label="Settings" 
                onClick={closeMoreMenu} 
                isActive={currentPath === '/settings'} 
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

const NavItem = ({ to, icon, label, isCollapsed, onShowTooltip, onHideTooltip }) => (
  <NavLink
    to={to}
    title={!isCollapsed ? label : undefined}
    onMouseEnter={isCollapsed ? (e) => onShowTooltip?.(label, e.currentTarget) : undefined}
    onMouseLeave={isCollapsed ? onHideTooltip : undefined}
    onFocus={isCollapsed ? (e) => onShowTooltip?.(label, e.currentTarget) : undefined}
    onBlur={isCollapsed ? onHideTooltip : undefined}
    onClick={onHideTooltip}
    className={({ isActive }) =>
      `flex items-center py-2 rounded-xl transition-all duration-200 motion-reduce:transition-none active:scale-[0.98] outline-none focus:outline-none focus:ring-0 focus-visible:outline-none ${
        isCollapsed ? 'gap-3 px-3.5 lg:gap-0 lg:px-0 lg:justify-center' : 'gap-3 px-3.5'
      } ${
        isActive 
          ? 'bg-sky-700/90 text-white font-bold shadow-md' 
          : 'text-white/90 hover:bg-sky-700/70 hover:text-white hover:shadow-sm'
      }`
    }
  >
    {icon && React.isValidElement(icon) ? React.cloneElement(icon, { className: 'w-[18px] h-[18px] shrink-0' }) : null}
    <span
      className={`text-sm font-medium truncate min-w-0 transition-opacity duration-200 motion-reduce:transition-none ${
        isCollapsed ? 'lg:opacity-0 lg:w-0' : 'opacity-100'
      }`}
    >
      {label || ''}
    </span>
  </NavLink>
);

const MobileNavItem = ({ to, icon, label, isCenter, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `flex flex-col items-center justify-center p-2 transition-all duration-200 active:scale-95 ${
        isActive ? 'text-sky-600 dark:text-sky-400 font-semibold transform -translate-y-0.5' : 'text-text-secondary hover:text-sky-600'
      } ${isCenter ? '-mt-6' : ''}`
    }
  >
    <div className={`${isCenter ? 'p-4 bg-sky-600 hover:bg-sky-700 text-white rounded-full shadow-lg shadow-sky-600/30 border-4 border-background transition-all duration-200 active:scale-95' : ''}`}>
      {icon && React.isValidElement(icon) ? React.cloneElement(icon, { className: isCenter ? 'w-6 h-6' : 'w-5 h-5 mb-1' }) : null}
    </div>
    {!isCenter && <span className="text-[10px] font-medium mt-1">{label || ''}</span>}
  </NavLink>
);

const SimpleMoreMenuItem = ({ to, icon, label, onClick, isActive }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 active:scale-[0.98] ${
      isActive 
        ? 'bg-[#E0F2FE] text-[#0369A1] dark:bg-[#0369A1]/20 dark:text-[#0369A1] font-semibold' 
        : 'text-text-secondary hover:bg-surface hover:text-sky-600'
    }`}
  >
    <div className={`p-1.5 rounded-lg transition-colors duration-200 ${isActive ? 'bg-sky-600 text-white' : 'bg-surface text-text-secondary'}`}>
      {icon && React.isValidElement(icon) ? React.cloneElement(icon, { className: 'w-4 h-4' }) : null}
    </div>
    <span className="text-sm">{label || ''}</span>
  </Link>
);

export default Layout;
