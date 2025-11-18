import React, { useState, useMemo } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { type JournalEntry } from '../types';
import { Icon } from '../components/ui/Icon';

interface ReportsProps {
    journalEntries: JournalEntry[];
}

const currencies = [
    {id: 1, code: 'AFN'}, {id: 2, code: 'USD'}, {id: 3, code: 'EUR'},
    {id: 4, code: 'PKR'}, {id: 5, code: 'IRR'}, {id: 6, code: 'AED'}
];

export const Reports: React.FC<ReportsProps> = ({ journalEntries }) => {
    const { t, language } = useAppContext();
    const isRTL = language === 'dr' || language === 'ps';

    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [filterCurrency, setFilterCurrency] = useState('all');

    const filteredJournal = useMemo(() => {
        let journal = journalEntries;
        
        if (filterCurrency !== 'all') {
            journal = journal.filter(entry => entry.currency_code === filterCurrency);
        }

        if (startDate) {
            const start = new Date(startDate);
            start.setHours(0, 0, 0, 0);
            journal = journal.filter(entry => new Date(entry.entry_date) >= start);
        }

        if (endDate) {
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            journal = journal.filter(entry => new Date(entry.entry_date) <= end);
        }

        return journal;
    }, [startDate, endDate, filterCurrency, journalEntries]);
    
    const totals = useMemo(() => {
        return filteredJournal.reduce((acc, entry) => {
            acc.debit += entry.debit;
            acc.credit += entry.credit;
            return acc;
        }, { debit: 0, credit: 0 });
    }, [filteredJournal]);
    
    const formatNumber = (num: number) => {
        return num > 0 ? new Intl.NumberFormat().format(num) : '-';
    };

    const handleExportCSV = () => {
        const headers = ["Date", "Account", "Description", "Debit", "Credit", "Currency"];
        const csvContent = [
            headers.join(','),
            ...filteredJournal.map(entry => [
                new Date(entry.entry_date).toISOString().split('T')[0],
                `"${entry.account_name.replace(/"/g, '""')}"`,
                `"${t(entry.description).replace(/"/g, '""')}"`,
                entry.debit,
                entry.credit,
                entry.currency_code
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", `journal_report_${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };
    
    return (
        <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                <h2 className="text-xl font-semibold">{t('journal')}</h2>
                 <button onClick={handleExportCSV} className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition whitespace-nowrap w-full sm:w-auto">
                    <Icon name="Download" className="w-5 h-5" />
                    <span>{t('export_to_csv')}</span>
                </button>
            </div>

            {/* Filters */}
            <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2 col-span-1 md:col-span-2">
                        <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700" placeholder={t('start_date')} />
                        <span className="text-gray-500">-</span>
                        <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700" placeholder={t('end_date')} />
                    </div>
                     <select onChange={e => setFilterCurrency(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700">
                        <option value="all">{t('all_currencies')}</option>
                        {currencies.map(c => <option key={c.id} value={c.code}>{c.code}</option>)}
                    </select>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('date')}</th>
                            <th scope="col" className="px-6 py-3">{t('account')}</th>
                            <th scope="col" className="px-6 py-3">{t('description')}</th>
                            <th scope="col" className="px-6 py-3">{t('currency')}</th>
                            <th scope="col" className="px-6 py-3 text-right">{t('debit')}</th>
                            <th scope="col" className="px-6 py-3 text-right">{t('credit')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredJournal.length > 0 ? (
                            filteredJournal.map((entry) => (
                                <tr key={entry.entry_id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="px-6 py-4">
                                        {new Date(entry.entry_date).toLocaleDateString(isRTL ? 'fa-IR' : 'en-CA')}
                                    </td>
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                        {entry.account_name}
                                    </td>
                                    <td className="px-6 py-4">{t(entry.description)}</td>
                                    <td className="px-6 py-4">{entry.currency_code}</td>
                                    <td className="px-6 py-4 text-right font-mono text-green-600 dark:text-green-400">
                                        {formatNumber(entry.debit)}
                                    </td>
                                    <td className="px-6 py-4 text-right font-mono text-red-600 dark:text-red-400">
                                        {formatNumber(entry.credit)}
                                    </td>
                                </tr>
                            ))
                        ) : (
                             <tr>
                                <td colSpan={6} className="text-center py-10 text-gray-500 dark:text-gray-400">
                                    {t('no_journal_entries_found')}
                                </td>
                            </tr>
                        )}
                    </tbody>
                    <tfoot className="font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700">
                        <tr>
                           <td colSpan={4} className="px-6 py-3 text-right">Total</td>
                           <td className="px-6 py-3 text-right font-mono text-green-600 dark:text-green-400">{new Intl.NumberFormat().format(totals.debit)}</td>
                           <td className="px-6 py-3 text-right font-mono text-red-600 dark:text-red-400">{new Intl.NumberFormat().format(totals.credit)}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
};