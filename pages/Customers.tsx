import React, { useState, useMemo } from 'react';
import { Icon } from '../components/ui/Icon';
import { useAppContext } from '../hooks/useAppContext';
import { type Customer, CustomerType } from '../types';

interface CustomersProps {
  customers: Customer[];
  onAdd: () => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customerId: number) => void;
}

const KYCStatusBadge: React.FC<{ status: 'verified' | 'pending' | 'rejected' }> = ({ status }) => {
    const { t } = useAppContext();
    const baseClasses = 'px-3 py-1 text-xs font-medium rounded-full inline-block';
    if (status === 'verified') {
        return <span className={`${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300`}>{t('verified')}</span>;
    }
    return <span className={`${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300`}>{t('pending')}</span>;
};

const FilterButton: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, isActive, onClick }) => (
  <button
    onClick={onClick}
    type="button"
    className={`px-3 py-1 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
      isActive
        ? 'bg-primary-600 text-white shadow'
        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
    }`}
  >
    {label}
  </button>
);

export const Customers: React.FC<CustomersProps> = ({ customers, onAdd, onEdit, onDelete }) => {
  const { t } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredCustomers = useMemo(() => {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    return customers.filter(customer => {
      const matchesSearch = 
        customer.full_name.toLowerCase().includes(lowerCaseSearchTerm) ||
        customer.tazkira_passport_no.toLowerCase().includes(lowerCaseSearchTerm);
      const matchesType = filterType === 'all' || customer.customer_type === filterType;
      const matchesStatus = filterStatus === 'all' || customer.kyc_status === filterStatus;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [searchTerm, filterType, filterStatus, customers]);
  
  const handleClearFilters = () => {
    setFilterType('all');
    setFilterStatus('all');
    setSearchTerm('');
  };

  const isAnyFilterActive = filterType !== 'all' || filterStatus !== 'all' || searchTerm !== '';

  const typeFilters = [
    { label: t('all'), value: 'all' },
    { label: t('individual'), value: CustomerType.INDIVIDUAL },
    { label: t('corporate'), value: CustomerType.CORPORATE },
  ];

  const statusFilters = [
    { label: t('all'), value: 'all' },
    { label: t('verified'), value: 'verified' },
    { label: t('pending'), value: 'pending' },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
        <h2 className="text-xl font-semibold">{t('customer_management')}</h2>
        <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
                <input
                    type="text"
                    placeholder={t('search_customers')}
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full ps-10 pe-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-primary-500 focus:border-primary-500"
                />
                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                    <Icon name="Search" className="w-5 h-5 text-gray-400" />
                </div>
            </div>
            <button 
              onClick={onAdd}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition whitespace-nowrap"
            >
                <Icon name="Plus" className="w-5 h-5" />
                <span>{t('add_new_customer')}</span>
            </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center flex-wrap gap-x-8 gap-y-4 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('customer_type')}:</span>
              <div className="flex items-center bg-gray-100 dark:bg-gray-900 rounded-lg p-1">
                  {typeFilters.map(filter => (
                      <FilterButton 
                          key={filter.value}
                          label={filter.label}
                          isActive={filterType === filter.value}
                          onClick={() => setFilterType(filter.value)}
                      />
                  ))}
              </div>
          </div>
          <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('kyc_status')}:</span>
              <div className="flex items-center bg-gray-100 dark:bg-gray-900 rounded-lg p-1">
                  {statusFilters.map(filter => (
                      <FilterButton 
                          key={filter.value}
                          label={filter.label}
                          isActive={filterStatus === filter.value}
                          onClick={() => setFilterStatus(filter.value)}
                      />
                  ))}
              </div>
          </div>
          {isAnyFilterActive && (
            <button
                onClick={handleClearFilters}
                className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline transition-colors"
            >
                {t('clear_filters')}
            </button>
          )}
      </div>


      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">{t('name')}</th>
              <th scope="col" className="px-6 py-3">{t('phone')}</th>
              <th scope="col" className="px-6 py-3">{t('type')}</th>
              <th scope="col" className="px-6 py-3">{t('kyc_status')}</th>
              <th scope="col" className="px-6 py-3 text-center">{t('actions')}</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr key={customer.customer_id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                      {customer.full_name}
                    </td>
                    <td className="px-6 py-4">{customer.phone_number}</td>
                    <td className="px-6 py-4">{t(customer.customer_type)}</td>
                    <td className="px-6 py-4">
                      <KYCStatusBadge status={customer.kyc_status} />
                    </td>
                    <td className="px-6 py-4 text-center">
                        <div className="flex justify-center items-center gap-2">
                            <button onClick={() => onEdit(customer)} className="p-1 text-blue-500 hover:text-blue-700"><Icon name="Edit" className="w-5 h-5"/></button>
                            <button onClick={() => onDelete(customer.customer_id)} className="p-1 text-red-500 hover:text-red-700"><Icon name="Trash" className="w-5 h-5"/></button>
                        </div>
                    </td>
                  </tr>
                ))
            ) : (
                <tr>
                    <td colSpan={5} className="text-center py-10 text-gray-500 dark:text-gray-400">
                        {t('no_customers_found')}
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};