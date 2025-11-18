import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import { Icon } from '../ui/Icon';
import { type HawalaOut, HawalaStatus, type Customer } from '../../types';

interface HawalaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (hawalaData: any) => void;
  hawala: HawalaOut | null;
  customers: Customer[];
}

const currencies = [
    {id: 2, code: 'USD'}, {id: 3, code: 'EUR'}, {id: 4, code: 'PKR'},
    {id: 6, code: 'AED'}
];

const initialFormData = {
    hawala_no: `HW-${Date.now().toString().slice(-4)}`,
    sender_customer_id: 0,
    receiver_name: '',
    receiver_phone: '',
    destination_city: '',
    destination_country: '',
    amount: 0,
    currency_id: 2,
    commission: 0,
    status: HawalaStatus.PENDING,
};

export const HawalaModal: React.FC<HawalaModalProps> = ({ isOpen, onClose, onSave, hawala, customers }) => {
  const { t } = useAppContext();
  const [formData, setFormData] = useState<any>(initialFormData);

  useEffect(() => {
    if (hawala) {
      setFormData(hawala);
    } else {
      setFormData({
        ...initialFormData,
         hawala_no: `HW-${Date.now().toString().slice(-4)}`,
         sender_customer_id: customers.length > 0 ? customers[0].customer_id : 0,
      });
    }
  }, [hawala, isOpen, customers]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const isNumeric = ['amount', 'commission', 'sender_customer_id', 'currency_id'].includes(name);
    setFormData((prev: any) => ({ ...prev, [name]: isNumeric ? parseFloat(value) || 0 : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center sticky top-0 bg-white dark:bg-gray-800 z-10">
          <h3 className="text-xl font-semibold">{hawala ? t('edit_hawala') : t('add_hawala')}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <Icon name="Close" className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium">{t('hawala_no')}</label>
                <input type="text" name="hawala_no" value={formData.hawala_no} onChange={handleChange} required className="mt-1 w-full input-style" />
            </div>
             <div>
                <label className="block text-sm font-medium">{t('sender')}</label>
                <select name="sender_customer_id" value={formData.sender_customer_id} onChange={handleChange} required className="mt-1 w-full input-style">
                    {customers.map(c => <option key={c.customer_id} value={c.customer_id}>{c.full_name}</option>)}
                </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">{t('receiver_name')}</label>
                <input type="text" name="receiver_name" value={formData.receiver_name} onChange={handleChange} required className="mt-1 w-full input-style" />
              </div>
              <div>
                <label className="block text-sm font-medium">{t('receiver_phone')}</label>
                <input type="tel" name="receiver_phone" value={formData.receiver_phone} onChange={handleChange} required className="mt-1 w-full input-style" />
              </div>
          </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">{t('destination_city')}</label>
                <input type="text" name="destination_city" value={formData.destination_city} onChange={handleChange} required className="mt-1 w-full input-style" />
              </div>
              <div>
                <label className="block text-sm font-medium">{t('destination_country')}</label>
                <input type="text" name="destination_country" value={formData.destination_country} onChange={handleChange} required className="mt-1 w-full input-style" />
              </div>
          </div>
           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium">{t('amount')}</label>
                <div className="flex">
                    <input type="number" name="amount" value={formData.amount} onChange={handleChange} required className="mt-1 w-full rounded-s-md input-style" />
                    <select name="currency_id" value={formData.currency_id} onChange={handleChange} className="mt-1 rounded-e-md border-s-0 input-style">
                         {currencies.map(c => <option key={c.id} value={c.id}>{c.code}</option>)}
                    </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium">{t('commission')}</label>
                <input type="number" name="commission" value={formData.commission} onChange={handleChange} required className="mt-1 w-full input-style" />
              </div>
          </div>
          <div>
            <label className="block text-sm font-medium">{t('status')}</label>
            <select name="status" value={formData.status} onChange={handleChange} className="mt-1 w-full input-style">
                {Object.values(HawalaStatus).map(s => <option key={s} value={s}>{t(s)}</option>)}
            </select>
          </div>
          
          <div className="pt-2 flex justify-end gap-3 sticky bottom-0 bg-white dark:bg-gray-800 py-4">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition">
              {t('cancel')}
            </button>
            <button type="submit" className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 transition">
              {t('save_changes')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
