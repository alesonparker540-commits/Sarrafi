import React from 'react';
import { useAppContext } from '../hooks/useAppContext';

interface WelcomeProps {
    onNavigate: (view: 'login' | 'register') => void;
    isRegisterDisabled: boolean;
}

export const Welcome: React.FC<WelcomeProps> = ({ onNavigate, isRegisterDisabled }) => {
    const { t, theme } = useAppContext();

    return (
        <div className={`flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 ${theme}`}>
            <div className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg text-center">
                <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse mb-4">
                    <span className="text-5xl text-primary-500">؋</span>
                    <h1 className="text-4xl font-bold text-gray-800 dark:text-white">Sarrafi</h1>
                </div>
                <h2 className="text-2xl text-gray-700 dark:text-gray-200">{t('welcome_to_sarrafi')}</h2>
                <p className="text-gray-500 dark:text-gray-400">{t('account_setup_info')}</p>
                
                <div className="pt-4 space-y-4">
                    <button
                        onClick={() => onNavigate('login')}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                    >
                        {t('login_existing_account')}
                    </button>
                    <button
                        onClick={() => onNavigate('register')}
                        disabled={isRegisterDisabled}
                        className="w-full flex justify-center py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {t('create_admin_account')}
                    </button>
                </div>
            </div>
        </div>
    );
};
