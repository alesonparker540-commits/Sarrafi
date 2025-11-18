import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Icon } from '../components/ui/Icon';
import { type User } from '../types';

const StatusBadge: React.FC<{ active: boolean }> = ({ active }) => {
    const { t } = useAppContext();
    const baseClasses = 'px-3 py-1 text-xs font-medium rounded-full inline-block';
    if (active) {
        return <span className={`${baseClasses} bg-green-100 text-green-800`}>{t('active')}</span>;
    }
    return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>{t('inactive')}</span>;
};

interface SettingsProps {
    users: User[];
    onAddUser: () => void;
    onEditUser: (user: User) => void;
    onDeleteUser: (userId: number) => void;
    onBackup: () => void;
    onOpenChangePasswordModal: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ users, onAddUser, onEditUser, onDeleteUser, onBackup, onOpenChangePasswordModal }) => {
    const { t } = useAppContext();
    return (
        <div className="space-y-8">
            {/* User Management */}
            <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                    <h2 className="text-xl font-semibold">{t('user_management')}</h2>
                    <button onClick={onAddUser} className="flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition whitespace-nowrap">
                        <Icon name="Plus" className="w-5 h-5" />
                        <span>{t('add_new_user')}</span>
                    </button>
                </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('full_name')}</th>
                            <th scope="col" className="px-6 py-3">{t('username')}</th>
                            <th scope="col" className="px-6 py-3">{t('role')}</th>
                            <th scope="col" className="px-6 py-3">{t('status')}</th>
                            <th scope="col" className="px-6 py-3 text-center">{t('actions')}</th>
                        </tr>
                        </thead>
                        <tbody>
                        {users.map((user) => (
                            <tr key={user.user_id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{user.full_name}</td>
                                <td className="px-6 py-4">{user.username}</td>
                                <td className="px-6 py-4">{user.role}</td>
                                <td className="px-6 py-4"><StatusBadge active={user.is_active} /></td>
                                <td className="px-6 py-4 text-center">
                                    <div className="flex justify-center items-center gap-2">
                                        <button onClick={() => onEditUser(user)} className="p-1 text-blue-500 hover:text-blue-700"><Icon name="Edit" className="w-5 h-5"/></button>
                                        <button onClick={() => onDeleteUser(user.user_id)} className="p-1 text-red-500 hover:text-red-700"><Icon name="Trash" className="w-5 h-5"/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            {/* Security & Backup */}
            <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md">
                 <h2 className="text-xl font-semibold mb-6">{t('security')}</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Change Password */}
                    <div className="space-y-2">
                        <h3 className="font-medium">{t('change_password')}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            It's a good practice to use a strong password that you're not using elsewhere.
                        </p>
                        <button onClick={onOpenChangePasswordModal} className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                             <Icon name="Key" className="w-5 h-5" />
                             {t('change_password')}
                        </button>
                    </div>
                    {/* Database Backup */}
                     <div className="space-y-2">
                        <h3 className="font-medium">{t('database_backup')}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                           Create a backup of your entire database. Keep it in a safe place.
                        </p>
                        <div className="flex items-center gap-4">
                            <button onClick={onBackup} className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                                <Icon name="Database" className="w-5 h-5" />
                                {t('backup_now')}
                            </button>
                            <p className="text-xs text-gray-500">{t('last_backup')}: 2023-10-26 05:00 AM</p>
                        </div>
                    </div>
                 </div>
            </div>
        </div>
    );
};