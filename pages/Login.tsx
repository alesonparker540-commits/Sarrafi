import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Icon } from '../components/ui/Icon';

interface LoginProps {
  onLogin: (username: string, password_hash: string) => void;
  onNavigateToWelcome: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onNavigateToWelcome }) => {
    const { t, theme } = useAppContext();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onLogin(username, password);
    };

    return (
        <div className={`flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 ${theme}`}>
            <div className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="text-center">
                    <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse mb-4">
                        <span className="text-4xl text-primary-500">؋</span>
                        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Sarrafi</h1>
                    </div>
                    <h2 className="text-xl text-gray-600 dark:text-gray-300">{t('login_to_your_account')}</h2>
                </div>
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            {t('username')}
                        </label>
                        <div className="mt-1">
                            <input
                                id="username"
                                name="username"
                                type="text"
                                autoComplete="username"
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 bg-gray-50 dark:bg-gray-700"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="password"  className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            {t('password')}
                        </label>
                        <div className="mt-1">
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 bg-gray-50 dark:bg-gray-700"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                        >
                            {t('login')}
                        </button>
                    </div>
                </form>
                 <p className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
                    <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToWelcome(); }} className="font-medium text-primary-600 hover:text-primary-500">
                        {t('back_to_welcome')}
                    </a>
                </p>
            </div>
        </div>
    );
};
