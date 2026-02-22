import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HomeIcon, UserIcon, DocumentChartBarIcon as DocumentHeaderIcon, ChatBubbleLeftIcon as ChatIcon, DocumentCheckIcon, UserCircleIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
import { HomeIcon as HomeSolid, UserIcon as UserSolid, DocumentChartBarIcon as DocSolid, ChatBubbleLeftIcon as ChatSolid, DocumentCheckIcon as DocCheckSolid, UserCircleIcon as UserCircleSolid, InformationCircleIcon as InfoSolid } from '@heroicons/react/24/solid';
import { useTranslation } from 'react-i18next';

const Layout = ({ children }) => {
  const location = useLocation();
  const path = location.pathname;
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const navItems = [
    { name: t('home'), path: '/', icon: HomeIcon, activeIcon: HomeSolid },
    { name: t('chat'), path: '/chat', icon: ChatIcon, activeIcon: ChatSolid },
    { name: t('eligibility'), path: '/eligibility', icon: DocumentHeaderIcon, activeIcon: DocSolid },
    { name: t('documents'), path: '/documents', icon: DocumentCheckIcon, activeIcon: DocCheckSolid },
    { name: t('profile'), path: '/profile', icon: UserCircleIcon, activeIcon: UserCircleSolid },
    { name: t('about'), path: '/about', icon: InformationCircleIcon, activeIcon: InfoSolid },
  ];

  return (
    <div className="min-h-screen flex flex-col relative pb-20 md:pb-0">
      {/* Top Navbar for Desktop */}
      <header className="hidden md:flex items-center justify-between px-8 py-4 glass-card mx-8 mt-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-saffron flex items-center justify-center text-white font-bold text-xl">
            S
          </div>
          <h1 className="text-2xl font-bold font-hindi">{t('app_name')}</h1>
        </div>
        <div className="flex items-center gap-6">
          <nav className="flex gap-2 mr-4 bg-white/10 p-1 rounded-xl">
            <button onClick={() => changeLanguage('en')} className={`px-3 py-1 text-sm font-semibold rounded-lg transition-colors ${i18n.language === 'en' ? 'bg-saffron text-white shadow-xl' : 'hover:bg-white/10'}`}>EN</button>
            <button onClick={() => changeLanguage('hi')} className={`px-3 py-1 text-sm font-semibold rounded-lg transition-colors ${i18n.language === 'hi' ? 'bg-saffron text-white shadow-xl' : 'hover:bg-white/10'}`}>हिंदी</button>
            <button onClick={() => changeLanguage('mr')} className={`px-3 py-1 text-sm font-semibold rounded-lg transition-colors ${i18n.language === 'mr' ? 'bg-saffron text-white shadow-xl' : 'hover:bg-white/10'}`}>मराठी</button>
          </nav>
          <nav className="flex gap-4">
          {navItems.map((item) => {
            const isActive = path === item.path || (path !== '/' && item.path !== '/' && path.startsWith(item.path));
            const Icon = isActive ? item.activeIcon : item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                  isActive ? 'bg-white/20 font-semibold' : 'hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-card rounded-none rounded-t-2xl border-b-0 border-r-0 border-l-0 pb-safe z-50">
        <div className="flex justify-around items-center p-4">
          {navItems.map((item) => {
            const isActive = path === item.path || (path !== '/' && item.path !== '/' && path.startsWith(item.path));
            const Icon = isActive ? item.activeIcon : item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex flex-col items-center gap-1 transition-all ${
                  isActive ? 'text-saffron scale-110' : 'text-white/70 hover:text-white'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs font-medium">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
