import React, { useState, useRef } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Icon } from '../components/ui/Icon';

interface RegisterProps {
  onRegister: (userData: { full_name: string, username: string, password_hash: string, profile_pic_url?: string }) => void;
  onNavigateToWelcome: () => void;
}

export const Register: React.FC<RegisterProps> = ({ onRegister, onNavigateToWelcome }) => {
    const { t, theme } = useAppContext();
    const [fullName, setFullName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [profilePic, setProfilePic] = useState<string | null>(null);
    const [error, setError] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfilePic(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (password !== confirmPassword) {
            setError(t('passwords_do_not_match'));
            return;
        }
        if (password.length < 8) {
            setError(t('password_too_short'));
            return;
        }
        onRegister({ full_name: fullName, username, password_hash: password, profile_pic_url: profilePic || undefined });
    };

    return (
        <div className={`flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 ${theme}`}>
            <div className="w-full max-w-md p-8 space-y-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                <div className="text-center">
                    <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse mb-4">
                        <span className="text-4xl text-primary-500">؋</span>
                        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Sarrafi</h1>
                    </div>
                    <h2 className="text-xl text-gray-600 dark:text-gray-300">{t('setup_admin_account')}</h2>
                </div>
                <form className="space-y-4" onSubmit={handleSubmit}>
                    {error && <div className="p-3 bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300 rounded-md text-sm">{error}</div>}
                    
                    <div className="flex flex-col items-center space-y-3">
                         <div className="w-24 h-24 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                            {profilePic ? (
                                <img src={profilePic} alt="Profile Preview" className="w-full h-full object-cover" />
                            ) : (
                                <Icon name="UserCircle" className="w-20 h-20 text-gray-400" />
                            )}
                        </div>
                        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageChange} className="hidden" />
                        <button type="button" onClick={() => fileInputRef.current?.click()} className="text-sm font-medium text-primary-600 hover:text-primary-500">
                            {t('select_image')}
                        </button>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('full_name')}</label>
                        <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required className="mt-1 w-full input-style" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('username')}</label>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required className="mt-1 w-full input-style" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('password')}</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1 w-full input-style" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('confirm_password')}</label>
                        <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="mt-1 w-full input-style" />
                    </div>
                    <div className="pt-2">
                        <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                            {t('create_account')}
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

const style = document.createElement('style');
style.innerHTML = `
  .input-style {
    padding: 0.5rem 0.75rem;
    border: 1px solid #D1D5DB; /* gray-300 */
    border-radius: 0.375rem;
    background-color: #F9FAFB; /* gray-50 */
    width: 100%;
  }
  .dark .input-style {
    border-color: #4B5563; /* dark:gray-600 */
    background-color: #374151; /* dark:gray-700 */
  }
`;
document.head.appendChild(style);
