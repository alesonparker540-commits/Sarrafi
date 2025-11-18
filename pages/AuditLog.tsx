import React, { useState, useMemo } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { type AuditLog, type User } from '../types';

interface AuditLogProps {
    logs: AuditLog[];
    users: User[];
}

export const AuditLogPage: React.FC<AuditLogProps> = ({ logs, users }) => {
    const { t, language } = useAppContext();
    const isRTL = language === 'dr' || language === 'ps';

    const [filterUser, setFilterUser] = useState('all');
    const [filterAction, setFilterAction] = useState('all');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const filteredLogs = useMemo(() => {
        return logs.filter(log => {
            const matchesUser = filterUser === 'all' || log.user_id.toString() === filterUser;
            const matchesAction = filterAction === 'all' || log.action === filterAction;
            const logDate = new Date(log.timestamp);
            
            let matchesDate = true;
            if (startDate) {
                const start = new Date(startDate);
                start.setHours(0,0,0,0);
                if (logDate < start) matchesDate = false;
            }
            if (endDate) {
                const end = new Date(endDate);
                end.setHours(23,59,59,999);
                if (logDate > end) matchesDate = false;
            }

            return matchesUser && matchesAction && matchesDate;
        }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    }, [logs, filterUser, filterAction, startDate, endDate]);

    // Fix: Use `Array.from` to correctly infer the type from the Set iterator, resolving a TypeScript error where the spread operator inferred `unknown[]`.
    const actionOptions: string[] = Array.from(new Set(logs.map(log => log.action)));

    return (
        <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">{t('user_activity_log')}</h2>
            
            <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('filter_by_user')}</label>
                    <select onChange={e => setFilterUser(e.target.value)} className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700">
                        <option value="all">{t('all_users')}</option>
                        {users.map(user => <option key={user.user_id} value={user.user_id}>{user.full_name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('filter_by_action')}</label>
                     <select onChange={e => setFilterAction(e.target.value)} className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700">
                        <option value="all">{t('all_actions')}</option>
                        {actionOptions.map(action => <option key={action} value={action}>{t(action)}</option>)}
                    </select>
                </div>
                <div className="md:col-span-2 flex items-end gap-2">
                    <div className="w-full">
                       <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('start_date')}</label>
                       <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700" />
                    </div>
                    <span className="text-gray-500 pb-2">-</span>
                    <div className="w-full">
                       <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('end_date')}</label>
                       <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700" />
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('timestamp')}</th>
                            <th scope="col" className="px-6 py-3">{t('user')}</th>
                            <th scope="col" className="px-6 py-3">{t('action')}</th>
                            <th scope="col" className="px-6 py-3">{t('details')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredLogs.length > 0 ? (
                            filteredLogs.map(log => (
                                <tr key={log.log_id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="px-6 py-4 whitespace-nowrap">{new Date(log.timestamp).toLocaleString(isRTL ? 'fa-IR' : 'en-CA')}</td>
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{log.username}</td>
                                    <td className="px-6 py-4"><span className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300">{t(log.action)}</span></td>
                                    <td className="px-6 py-4">{log.details}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="text-center py-10 text-gray-500 dark:text-gray-400">
                                    {t('no_logs_found')}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}