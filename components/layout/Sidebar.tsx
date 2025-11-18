
import React from 'react';
import { Icon } from '../ui/Icon';
import { type NavItem } from '../../types';
import { useAppContext } from '../../hooks/useAppContext';

interface SidebarProps {
  navItems: NavItem[];
  activePage: string;
  setActivePage: (page: string) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ navItems, activePage, setActivePage, onLogout }) => {
  const { t } = useAppContext();
  
  return (
    <div className="flex flex-col w-20 lg:w-64 bg-white dark:bg-gray-800 border-e border-gray-200 dark:border-gray-700 transition-all duration-300">
      <div className="flex items-center justify-center h-16 border-b border-gray-200 dark:border-gray-700">
         <div className="flex items-center space-x-2 rtl:space-x-reverse">
             <span className="text-2xl text-primary-500">؋</span>
             <h1 className="text-xl font-bold text-gray-800 dark:text-white hidden lg:block">Sarrafi</h1>
         </div>
      </div>
      <nav className="flex-1 px-2 lg:px-4 py-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`flex items-center justify-center lg:justify-start p-3 lg:px-4 lg:py-3 rounded-lg transition-colors duration-200 w-full ${
              activePage === item.id
                ? 'bg-primary-500 text-white'
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Icon name={item.icon} className="w-6 h-6" />
            <span className="hidden lg:block lg:ms-3">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="px-2 lg:px-4 py-4 border-t border-gray-200 dark:border-gray-700">
        <button
            onClick={onLogout}
            className="flex items-center justify-center lg:justify-start p-3 lg:px-4 lg:py-3 rounded-lg transition-colors duration-200 w-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
          >
            <Icon name="LogOut" className="w-6 h-6" />
            <span className="hidden lg:block lg:ms-3">{t('logout')}</span>
        </button>
      </div>
    </div>
  );
};
