import React, { useState, useMemo } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Icon } from '../components/ui/Icon';
import { HawalaStatus, type HawalaOut, type Customer } from '../types';

interface HawalaProps {
    hawalas: HawalaOut[];
    customers: Customer[];
    onAdd: () => void;
    onEdit: (hawala: HawalaOut) => void;
    onDelete: (hawalaId: number) => void;
}

const currencyCodes: {[key: number]: string} = {2: 'USD', 3: 'EUR', 4: 'PKR'};

const StatusBadge: React.FC<{ status: HawalaStatus }> = ({ status }) => {
    const { t } = useAppContext();
    const baseClasses = 'px-2 py-1 text-xs font-semibold rounded-full';
    let colorClasses = '';

    switch(status) {
        case HawalaStatus.RECEIVED: 
            colorClasses = 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'; 
            break;
        case HawalaStatus.SENT: 
            colorClasses = 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'; 
            break;
        case HawalaStatus.PENDING: 
            colorClasses = 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'; 
            break;
        case HawalaStatus.CANCELLED: 
            colorClasses = 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'; 
            break;
        default: 
            colorClasses = 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'; 
            break;
    }
    return <span className={`${baseClasses} ${colorClasses}`}>{t(status)}</span>
}

export const Hawala: React.FC<HawalaProps> = ({ hawalas, customers, onAdd, onEdit, onDelete }) => {
    const { t } = useAppContext();
    const [activeTab, setActiveTab] = useState('outgoing');
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const customerMap = useMemo(() => {
      const map = new Map<number, string>();
      customers.forEach(c => map.set(c.customer_id, c.full_name));
      return map;
    }, [customers]);

    const filteredHawalas = useMemo(() => {
        return hawalas.filter(h => {
            const senderName = customerMap.get(h.sender_customer_id) || '';
            const matchesSearch = searchTerm === '' ||
                h.hawala_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
                senderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                h.receiver_name.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesStatus = filterStatus === 'all' || h.status === filterStatus;
            
            let matchesDate = true;
            const hawalaDate = new Date(h.sent_date);
            if (startDate) {
                const start = new Date(startDate);
                start.setHours(0, 0, 0, 0);
                if (hawalaDate < start) matchesDate = false;
            }
            if (endDate) {
                const end = new Date(endDate);
                end.setHours(23, 59, 59, 999);
                if (hawalaDate > end) matchesDate = false;
            }
            return matchesSearch && matchesStatus && matchesDate;
        });
    }, [hawalas, searchTerm, filterStatus, startDate, endDate, customerMap]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <h2 className="text-xl font-semibold">{t('hawala')}</h2>
                <button onClick={onAdd} className="flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition whitespace-nowrap w-full sm:w-auto">
                    <Icon name="Plus" className="w-5 h-5" />
                    <span>{t('new_hawala')}</span>
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md">
                <div className="border-b border-gray-200 dark:border-gray-700">
                    <nav className="-mb-px flex gap-6" aria-label="Tabs">
                        <button
                            onClick={() => setActiveTab('outgoing')}
                            className={`shrink-0 border-b-2 px-1 pb-4 text-sm font-medium ${activeTab === 'outgoing' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'}`}
                        >
                            {t('outgoing_hawala')}
                        </button>
                        <button
                            onClick={() => setActiveTab('incoming')}
                            className={`shrink-0 border-b-2 px-1 pb-4 text-sm font-medium ${activeTab === 'incoming' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'}`}
                        >
                            {t('incoming_hawala')}
                        </button>
                    </nav>
                </div>

                {/* Filters */}
                <div className="py-6 border-b border-gray-200 dark:border-gray-700 space-y-4">
                    <div className="relative w-full">
                        <input
                            type="text"
                            placeholder={t('search_by_hawala_no_or_name')}
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="w-full ps-10 pe-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500 focus:border-primary-500"
                        />
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <Icon name="Search" className="w-5 h-5 text-gray-400" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <select onChange={e => setFilterStatus(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700">
                            <option value="all">{t('all_statuses')}</option>
                            {Object.values(HawalaStatus).map(status => <option key={status} value={status}>{t(status)}</option>)}
                        </select>
                        <div className="sm:col-span-2 flex items-center gap-2">
                            <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700" placeholder={t('start_date')} />
                            <span className="text-gray-500">-</span>
                            <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700" placeholder={t('end_date')} />
                        </div>
                    </div>
                </div>
                
                <div className="pt-6 overflow-x-auto">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">{t('hawala_no')}</th>
                                <th scope="col" className="px-6 py-3">{t('date')}</th>
                                <th scope="col" className="px-6 py-3">{t('sender')}</th>
                                <th scope="col" className="px-6 py-3">{t('receiver')}</th>
                                <th scope="col" className="px-6 py-3">{t('amount')}</th>
                                <th scope="col" className="px-6 py-3">{t('status')}</th>
                                <th scope="col" className="px-6 py-3 text-center">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredHawalas.length > 0 ? (
                                filteredHawalas.map((h) => (
                                    <tr key={h.hawala_out_id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{h.hawala_no}</td>
                                        <td className="px-6 py-4">{new Date(h.sent_date).toLocaleDateString()}</td>
                                        <td className="px-6 py-4">{customerMap.get(h.sender_customer_id) || 'Unknown'}</td>
                                        <td className="px-6 py-4">{h.receiver_name}</td>
                                        <td className="px-6 py-4 font-mono">{`${new Intl.NumberFormat().format(h.amount)} ${currencyCodes[h.currency_id]}`}</td>
                                        <td className="px-6 py-4"><StatusBadge status={h.status} /></td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex justify-center items-center gap-2">
                                                <button onClick={() => onEdit(h)} className="p-1 text-blue-500 hover:text-blue-700"><Icon name="Edit" className="w-5 h-5"/></button>
                                                <button onClick={() => onDelete(h.hawala_out_id)} className="p-1 text-red-500 hover:text-red-700"><Icon name="Trash" className="w-5 h-5"/></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="text-center py-10 text-gray-500 dark:text-gray-400">
                                        {t('no_hawalas_found')}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
};