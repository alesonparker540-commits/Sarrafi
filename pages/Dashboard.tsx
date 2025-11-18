import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useAppContext } from '../hooks/useAppContext';
import { Icon } from '../components/ui/Icon';
import { type Transaction, TransactionStatus, TransactionType, type User } from '../types';

interface DashboardStats {
    totalCustomers: number;
    dailyTransactions: number;
    pendingHawalas: number;
    totalVolume: number;
}
interface DashboardProps {
    currentUser: User | null;
    recentTransactions: Transaction[];
    onViewAllTransactions: () => void;
    stats: DashboardStats;
}

// Mock Data
const cashboxData = [
  { currency: 'AFN', balance: 15000000 },
  { currency: 'USD', balance: 250000 },
  { currency: 'EUR', balance: 85000 },
  { currency: 'PKR', balance: 7500000 },
  { currency: 'IRR', balance: 950000000 },
  { currency: 'AED', balance: 150000 },
];

const customerNames: {[key: number]: string} = {1: 'Najeebullah', 2: 'Fatima', 3: 'Ziaurahman Ltd.', 4: 'Aisha Noori', 5: 'Herat Trading Co.'};
const currencyCodes: {[key: number]: string} = {1: '؋', 2: '$', 3: '€'};

const StatCard: React.FC<{ title: string; value: string; icon: string; }> = ({ title, value, icon }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center space-x-4 rtl:space-x-reverse">
    <div className="p-3 bg-primary-100 dark:bg-primary-900/50 rounded-full">
        <Icon name={icon} className="w-6 h-6 text-primary-600 dark:text-primary-400" />
    </div>
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      <p className="text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
    </div>
  </div>
);

const getStatusBadge = (status: TransactionStatus) => {
    switch(status){
        case TransactionStatus.SETTLED: return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
        case TransactionStatus.PENDING: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
        default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
}

export const Dashboard: React.FC<DashboardProps> = ({ currentUser, recentTransactions, onViewAllTransactions, stats }) => {
    const { t, language } = useAppContext();
    const isRTL = language === 'dr' || language === 'ps';
    
    const formatNumber = (num: number) => new Intl.NumberFormat().format(num);

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold">{t('welcome_user', {name: currentUser?.full_name || ''})}</h2>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title={t('total_customers')} value={formatNumber(stats.totalCustomers)} icon="Users"/>
                <StatCard title={t('daily_transactions')} value={formatNumber(stats.dailyTransactions)} icon="Repeat"/>
                <StatCard title={t('total_volume_usd')} value={`$${formatNumber(stats.totalVolume)}`} icon="BarChart"/>
                <StatCard title={t('pending_hawalas')} value={formatNumber(stats.pendingHawalas)} icon="Globe"/>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {/* Cashbox Balances */}
                <div className="lg:col-span-3 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold mb-4">{t('cashbox_balances')}</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={cashboxData} layout="vertical" margin={{ top: 5, right: 20, left: isRTL ? 5: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
                                <XAxis type="number" stroke="rgb(156 163 175)" />
                                <YAxis dataKey="currency" type="category" stroke="rgb(156 163 175)" reversed={isRTL} />
                                <Tooltip contentStyle={{backgroundColor: 'rgba(31, 41, 55, 0.8)', border: 'none'}} />
                                <Legend />
                                <Bar dataKey="balance" fill="#10b981" name={t('balance')} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Transactions */}
                <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">{t('recent_transactions')}</h3>
                      <button onClick={onViewAllTransactions} className="text-sm text-primary-600 dark:text-primary-400 hover:underline">{t('view_all')}</button>
                    </div>
                    <div className="space-y-4">
                        {recentTransactions.length > 0 ? recentTransactions.map(tx => (
                            <div key={tx.transaction_id} className="flex items-center justify-between">
                                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                                    <div className={`p-2 rounded-full ${getStatusBadge(tx.status)}`}>
                                        <Icon name={tx.transaction_type === 'hawala_out' ? 'Globe' : 'Repeat'} className="w-5 h-5"/>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">{customerNames[tx.customer_id] || 'Unknown'}</p>
                                        <p className="text-xs text-gray-500">{t(tx.transaction_type)}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-sm">{`${currencyCodes[tx.currency_from_id] || ''} ${new Intl.NumberFormat().format(tx.amount_from)}`}</p>
                                    <span className={`px-2 py-0.5 text-xs rounded-full ${getStatusBadge(tx.status)}`}>{t(tx.status)}</span>
                                </div>
                            </div>
                        )) : (
                            <p className="text-sm text-gray-500 text-center py-4">{t('no_transactions_found')}</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
