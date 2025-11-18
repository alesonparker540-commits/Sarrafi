import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import { Icon } from '../ui/Icon';
import { type Transaction, TransactionType, TransactionStatus, type Customer } from '../../types';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (transactionData: any) => void;
  transaction: Transaction | null;
  customers: Customer[];
}

const currencies = [
    {id: 1, code: 'AFN'}, {id: 2, code: 'USD'}, {id: 3, code: 'EUR'},
    {id: 4, code: 'PKR'}, {id: 5, code: 'IRR'}, {id: 6, code: 'AED'}
];

const initialFormData = {
    document_no: `TR-${Date.now().toString().slice(-4)}`,
    transaction_type: TransactionType.BUY,
    status: TransactionStatus.SETTLED,
    customer_id: 0,
    amount_from: 0,
    currency_from_id: 2,
    amount_to: 0,
    currency_to_id: 1,
    exchange_rate: 90,
    commission: 0,
    description: '',
};

// Define constants for calculation logic
const COMMISSION_RATE = 0.001; // 0.1%
const LOCAL_CURRENCY_ID = 1; // AFN is ID 1

export const TransactionModal: React.FC<TransactionModalProps> = ({ isOpen, onClose, onSave, transaction, customers }) => {
  const { t } = useAppContext();
  const [formData, setFormData] = useState<any>(initialFormData);

  useEffect(() => {
    if (transaction) {
      setFormData(transaction);
    } else {
      setFormData({
        ...initialFormData,
        document_no: `TR-${Date.now().toString().slice(-4)}`,
        customer_id: customers.length > 0 ? customers[0].customer_id : 0,
      });
    }
  }, [transaction, isOpen, customers]);

  // This effect handles the automatic calculations for amount_to and commission.
  useEffect(() => {
    const { amount_from, exchange_rate, currency_from_id, currency_to_id } = formData;

    // Only calculate if we have the necessary inputs to avoid errors and nonsensical results.
    if (amount_from > 0 && exchange_rate > 0) {
        let calculatedAmountTo = formData.amount_to; // Default to existing value

        // Case 1: Selling a foreign currency FOR local currency (e.g., USD -> AFN). Multiply by rate.
        if (currency_from_id !== LOCAL_CURRENCY_ID && currency_to_id === LOCAL_CURRENCY_ID) {
            calculatedAmountTo = amount_from * exchange_rate;
        } 
        // Case 2: Buying a foreign currency WITH local currency (e.g., AFN -> USD). Divide by rate.
        else if (currency_from_id === LOCAL_CURRENCY_ID && currency_to_id !== LOCAL_CURRENCY_ID) {
            calculatedAmountTo = amount_from / exchange_rate;
        }
        // Case 3: Foreign to Foreign (e.g. USD -> EUR). This is ambiguous without a base rate.
        // We'll treat it as a multiplication as a default assumption.
        else if (currency_from_id !== LOCAL_CURRENCY_ID && currency_to_id !== LOCAL_CURRENCY_ID) {
            calculatedAmountTo = amount_from * exchange_rate;
        }

        // If the calculation results in an invalid number (like infinity), do nothing.
        if (!isFinite(calculatedAmountTo) || isNaN(calculatedAmountTo)) {
            return;
        }

        const calculatedCommission = calculatedAmountTo * COMMISSION_RATE;
        
        // Use a functional update to set state, preventing issues with stale state.
        setFormData(prev => {
            const newAmountTo = parseFloat(calculatedAmountTo.toFixed(2));
            const newCommission = parseFloat(calculatedCommission.toFixed(2));
            
            // Only trigger a state update if the calculated values are different from the current ones.
            // This prevents re-renders if the inputs change but the result is the same.
            if (prev.amount_to !== newAmountTo || prev.commission !== newCommission) {
                return {
                    ...prev,
                    amount_to: newAmountTo,
                    commission: newCommission,
                };
            }
            return prev; // No change needed
        });
    }
  }, [formData.amount_from, formData.exchange_rate, formData.currency_from_id, formData.currency_to_id]); // Dependency array ensures this runs only when source values change.

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const isNumeric = ['amount_from', 'amount_to', 'exchange_rate', 'commission', 'customer_id', 'currency_from_id', 'currency_to_id'].includes(name);
    setFormData((prev: any) => ({ ...prev, [name]: isNumeric ? parseFloat(value) || 0 : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const final_amount = formData.amount_to + (formData.commission || 0);
    onSave({ ...formData, final_amount });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center sticky top-0 bg-white dark:bg-gray-800 z-10">
          <h3 className="text-xl font-semibold">{transaction ? t('edit_transaction') : t('add_transaction')}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <Icon name="Close" className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
                <label className="block text-sm font-medium">{t('document_no')}</label>
                <input type="text" name="document_no" value={formData.document_no} onChange={handleChange} required className="mt-1 w-full input-style" />
            </div>
            <div>
                <label className="block text-sm font-medium">{t('type')}</label>
                <select name="transaction_type" value={formData.transaction_type} onChange={handleChange} className="mt-1 w-full input-style">
                    {Object.values(TransactionType).map(type => <option key={type} value={type}>{t(type)}</option>)}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium">{t('status')}</label>
                <select name="status" value={formData.status} onChange={handleChange} className="mt-1 w-full input-style">
                    {Object.values(TransactionStatus).map(s => <option key={s} value={s}>{t(s)}</option>)}
                </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium">{t('customer')}</label>
            <select name="customer_id" value={formData.customer_id} onChange={handleChange} required className="mt-1 w-full input-style">
                {customers.map(c => <option key={c.customer_id} value={c.customer_id}>{c.full_name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">{t('amount_from')}</label>
                <div className="flex">
                    <input type="number" name="amount_from" value={formData.amount_from} onChange={handleChange} required className="mt-1 w-full rounded-s-md input-style" />
                    <select name="currency_from_id" value={formData.currency_from_id} onChange={handleChange} className="mt-1 rounded-e-md border-s-0 input-style">
                         {currencies.map(c => <option key={c.id} value={c.id}>{c.code}</option>)}
                    </select>
                </div>
              </div>
               <div>
                <label className="block text-sm font-medium">{t('amount_to')}</label>
                <div className="flex">
                    <input type="number" name="amount_to" value={formData.amount_to} onChange={handleChange} required className="mt-1 w-full rounded-s-md input-style" />
                    <select name="currency_to_id" value={formData.currency_to_id} onChange={handleChange} className="mt-1 rounded-e-md border-s-0 input-style">
                         {currencies.map(c => <option key={c.id} value={c.id}>{c.code}</option>)}
                    </select>
                </div>
              </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium">{t('exchange_rate')}</label>
                <input type="number" step="any" name="exchange_rate" value={formData.exchange_rate} onChange={handleChange} required className="mt-1 w-full input-style" />
            </div>
            <div>
                <label className="block text-sm font-medium">{t('commission')}</label>
                <input type="number" name="commission" value={formData.commission} onChange={handleChange} className="mt-1 w-full input-style" />
            </div>
          </div>
           <div>
                <label className="block text-sm font-medium">{t('description')}</label>
                <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="mt-1 w-full input-style" />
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

// Add a shared style for inputs to avoid repetition
const style = document.createElement('style');
style.innerHTML = `
  .input-style {
    padding: 0.5rem 0.75rem;
    border: 1px solid #D1D5DB; /* gray-300 */
    border-radius: 0.375rem;
    background-color: #F9FAFB; /* gray-50 */
  }
  .dark .input-style {
    border-color: #4B5563; /* dark:gray-600 */
    background-color: #374151; /* dark:gray-700 */
  }
`;
document.head.appendChild(style);