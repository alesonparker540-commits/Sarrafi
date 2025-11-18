import React, { useState, useMemo } from 'react';
import { Icon } from '../components/ui/Icon';
import { useAppContext } from '../hooks/useAppContext';
// Fix: Added Customer type to import.
import { type Transaction, TransactionStatus, TransactionType, type Customer } from '../types';

interface TransactionsProps {
    transactions: Transaction[];
    // Fix: Added customers prop to align with usage in App.tsx
    customers: Customer[];
    onAdd: () => void;
    onEdit: (transaction: Transaction) => void;
    onDelete: (transactionId: number) => void;
    onPrintTransaction: (transaction: Transaction) => void;
}

const currencyMap: {[key: number]: string} = {1: 'AFN', 2: 'USD', 3: 'EUR', 4: 'PKR', 5: 'IRR', 6: 'AED' };
const currencies = [
    {id: 1, code: 'AFN'}, {id: 2, code: 'USD'}, {id: 3, code: 'EUR'},
    {id: 4, code: 'PKR'}, {id: 5, code: 'IRR'}, {id: 6, code: 'AED'}
];

const StatusBadge: React.FC<{ status: TransactionStatus }> = ({ status }) => {
    const { t } = useAppContext();
    let colorClasses = '';
    switch (status) {
        case TransactionStatus.SETTLED: colorClasses = 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'; break;
        case TransactionStatus.UNSETTLED: colorClasses = 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'; break;
        case TransactionStatus.PENDING: colorClasses = 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'; break;
        case TransactionStatus.DEBTOR: colorClasses = 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'; break;
        case TransactionStatus.CREDITOR: colorClasses = 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'; break;
    }
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${colorClasses}`}>{t(status)}</span>;
};

export const Transactions: React.FC<TransactionsProps> = ({ transactions, customers, onAdd, onEdit, onDelete, onPrintTransaction }) => {
    const { t, language } = useAppContext();
    const isRTL = language === 'dr' || language === 'ps';

    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterCurrency, setFilterCurrency] = useState('all');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    // Fix: Replaced hardcoded customerMap with one derived from props.
    const customerMap = useMemo(() => {
        const map = new Map<number, string>();
        customers.forEach(c => map.set(c.customer_id, c.full_name));
        return map;
    }, [customers]);

    const filteredTransactions = useMemo(() => {
        let filtered = transactions;

        if (searchTerm) {
            // Fix: Updated search logic to use the new customerMap.
            filtered = filtered.filter(tx => {
                const customerName = customerMap.get(tx.customer_id) || '';
                return tx.document_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (customerName && customerName.toLowerCase().includes(searchTerm.toLowerCase()))
            });
        }
        if (filterType !== 'all') {
            filtered = filtered.filter(tx => tx.transaction_type === filterType);
        }
        if (filterStatus !== 'all') {
            filtered = filtered.filter(tx => tx.status === filterStatus);
        }
        if (filterCurrency !== 'all') {
            filtered = filtered.filter(tx => 
                currencyMap[tx.currency_from_id] === filterCurrency || 
                currencyMap[tx.currency_to_id] === filterCurrency
            );
        }
        if (startDate) {
            const start = new Date(startDate);
            start.setHours(0, 0, 0, 0);
            filtered = filtered.filter(tx => new Date(tx.transaction_date) >= start);
        }
        if (endDate) {
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            filtered = filtered.filter(tx => new Date(tx.transaction_date) <= end);
        }

        return filtered;
    }, [searchTerm, filterType, filterStatus, filterCurrency, startDate, endDate, transactions, customerMap]);
    
    const handleClearFilters = () => {
        setSearchTerm('');
        setFilterType('all');
        setFilterStatus('all');
        setFilterCurrency('all');
        setStartDate('');
        setEndDate('');
    };

    const isAnyFilterActive = useMemo(() => 
        searchTerm !== '' || 
        filterType !== 'all' || 
        filterStatus !== 'all' || 
        filterCurrency !== 'all' || 
        startDate !== '' || 
        endDate !== '',
      [searchTerm, filterType, filterStatus, filterCurrency, startDate, endDate]);

    const formatCurrency = (amount: number, currencyId: number) => {
        return `${new Intl.NumberFormat().format(amount)} ${currencyMap[currencyId]}`;
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
                <h2 className="text-xl font-semibold">{t('transaction_management')}</h2>
                <button onClick={onAdd} className="flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition whitespace-nowrap w-full sm:w-auto">
                    <Icon name="Plus" className="w-5 h-5" />
                    <span>{t('add_new_transaction')}</span>
                </button>
            </div>

            {/* Filters */}
            <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700 space-y-4">
                <div className="relative w-full">
                    <input
                        type="text"
                        placeholder={t('search_by_doc_or_customer')}
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full ps-10 pe-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500 focus:border-primary-500"
                    />
                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <Icon name="Search" className="w-5 h-5 text-gray-400" />
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <select value={filterType} onChange={e => setFilterType(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700">
                        <option value="all">{t('all_types')}</option>
                        {Object.values(TransactionType).map(type => <option key={type} value={type}>{t(type)}</option>)}
                    </select>
                    <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700">
                        <option value="all">{t('all_statuses')}</option>
                        {Object.values(TransactionStatus).map(status => <option key={status} value={status}>{t(status)}</option>)}
                    </select>
                    <select value={filterCurrency} onChange={e => setFilterCurrency(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700">
                        <option value="all">{t('all_currencies')}</option>
                        {currencies.map(c => <option key={c.id} value={c.code}>{c.code}</option>)}
                    </select>
                    <div className="flex items-center gap-2">
                        <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700" placeholder={t('start_date')} />
                        <span className="text-gray-500">-</span>
                        <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700" placeholder={t('end_date')} />
                    </div>
                </div>
                {isAnyFilterActive && (
                    <div className="flex justify-start pt-2">
                        <button
                            onClick={handleClearFilters}
                            className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline transition-colors"
                        >
                            {t('clear_filters')}
                        </button>
                    </div>
                )}
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('document_no')}</th>
                            <th scope="col" className="px-6 py-3">{t('date')}</th>
                            <th scope="col" className="px-6 py-3">{t('customer')}</th>
                            <th scope="col" className="px-6 py-3">{t('type')}</th>
                            <th scope="col" className="px-6 py-3">{t('amount_from')}</th>
                            <th scope="col" className="px-6 py-3">{t('amount_to')}</th>
                            <th scope="col" className="px-6 py-3">{t('status')}</th>
                            <th scope="col" className="px-6 py-3 text-center">{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredTransactions.length > 0 ? (
                            filteredTransactions.map(tx => (
                                <tr key={tx.transaction_id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="px-6 py-4 font-mono text-gray-900 dark:text-white">{tx.document_no}</td>
                                    <td className="px-6 py-4">{new Date(tx.transaction_date).toLocaleDateString(isRTL ? 'fa-IR' : 'en-CA')}</td>
                                    {/* Fix: Use customerMap.get() and provide a fallback for unknown customers. */}
                                    <td className="px-6 py-4">{customerMap.get(tx.customer_id) || t('unknown_customer')}</td>
                                    <td className="px-6 py-4">{t(tx.transaction_type)}</td>
                                    <td className="px-6 py-4 font-mono">{formatCurrency(tx.amount_from, tx.currency_from_id)}</td>
                                    <td className="px-6 py-4 font-mono">{formatCurrency(tx.amount_to, tx.currency_to_id)}</td>
                                    <td className="px-6 py-4"><StatusBadge status={tx.status} /></td>
                                    <td className="px-6 py-4 text-center">
                                        <div className="flex justify-center items-center gap-2">
                                            <button onClick={() => onPrintTransaction(tx)} className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white"><Icon name="Printer" className="w-5 h-5" /></button>
                                            <button onClick={() => onEdit(tx)} className="p-1 text-blue-500 hover:text-blue-700"><Icon name="Edit" className="w-5 h-5" /></button>
                                            <button onClick={() => onDelete(tx.transaction_id)} className="p-1 text-red-500 hover:text-red-700"><Icon name="Trash" className="w-5 h-5" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={8} className="text-center py-10 text-gray-500 dark:text-gray-400">
                                    {t('no_transactions_found')}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};