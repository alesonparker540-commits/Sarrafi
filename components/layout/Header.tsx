import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import { Icon } from '../ui/Icon';
import { type Language } from '../../context/AppContext';
import { type User } from '../../types';

interface HeaderProps {
    activePageTitle: string;
    user: User | null;
    onLogout: () => void;
    onOpenChangePasswordModal: () => void;
    onOpenProfilePictureModal: () => void;
    onPrintPage: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activePageTitle, user, onLogout, onOpenChangePasswordModal, onOpenProfilePictureModal, onPrintPage }) => {
  const { theme, toggleTheme, language, setLanguage, t } = useAppContext();
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const isRTL = language === 'dr' || language === 'ps';
  const userDropdownRef = useRef<HTMLDivElement>(null);


  const languages = {
    en: "English (EN)",
    dr: "دری (DR)",
    ps: "پښتو (PS)",
  };
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  return (
    <header className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 no-print">
      <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-white">{activePageTitle}</h1>

      <div className="flex items-center space-x-2 sm:space-x-4">
        {/* Print Page Button */}
        <button
          onClick={onPrintPage}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          title={t('print_page')}
        >
          <Icon name="Printer" className="w-6 h-6" />
        </button>

        {/* Language Selector */}
        <div className="relative">
          <button 
            onClick={() => setLangDropdownOpen(!langDropdownOpen)} 
            className="flex items-center space-x-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition"
            dir="ltr"
          >
            <Icon name="Globe" className="w-5 h-5"/>
            <span className="hidden sm:inline">{languages[language].split(' ')[0]}</span>
            <Icon name="ChevronDown" className="w-4 h-4" />
          </button>
          {langDropdownOpen && (
            <div className={`absolute ${isRTL ? 'left-0' : 'right-0'} mt-2 w-36 bg-white dark:bg-gray-700 rounded-md shadow-lg z-20`}>
              {(Object.keys(languages) as Language[]).map(lang => (
                <button
                  key={lang}
                  onClick={() => {
                    setLanguage(lang);
                    setLangDropdownOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600"
                >
                  {languages[lang]}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          <Icon name={theme === 'light' ? 'Moon' : 'Sun'} className="w-6 h-6" />
        </button>

        {/* User Profile */}
        <div className="relative" ref={userDropdownRef}>
            <button onClick={() => setUserDropdownOpen(!userDropdownOpen)} className="flex items-center space-x-2">
                {user?.profile_pic_url ? (
                    <img
                        src={user.profile_pic_url}
                        alt="User Avatar"
                        className="w-10 h-10 rounded-full object-cover"
                    />
                ) : (
                    <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center">
                        <Icon name="UserCircle" className="w-8 h-8 text-gray-400" />
                    </div>
                )}
                <div className={`hidden md:block ${isRTL ? 'text-right' : 'text-left'}`}>
                    <p className="font-semibold text-sm">{user?.full_name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{user?.role}</p>
                </div>
            </button>
            {userDropdownOpen && (
                 <div className={`absolute ${isRTL ? 'left-0' : 'right-0'} mt-2 w-56 bg-white dark:bg-gray-700 rounded-md shadow-lg z-20 overflow-hidden`}>
                    <div className="px-4 py-3 border-b dark:border-gray-600">
                        <p className="text-sm font-semibold">{user?.full_name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.username}</p>
                    </div>
                    <div className="py-1">
                        <button onClick={onOpenProfilePictureModal} className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600">
                            <Icon name="UserCircle" className="w-5 h-5"/>
                            {t('change_profile_picture')}
                        </button>
                        <button onClick={onOpenChangePasswordModal} className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600">
                           <Icon name="Key" className="w-5 h-5"/>
                           {t('change_password')}
                        </button>
                    </div>
                    <div className="py-1 border-t dark:border-gray-600">
                        <button onClick={onLogout} className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-600">
                            <Icon name="LogOut" className="w-5 h-5" />
                            {t('logout')}
                        </button>
                    </div>
                 </div>
            )}
        </div>
      </div>
    </header>
  );
};
