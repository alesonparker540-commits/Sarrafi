import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import { Icon } from '../ui/Icon';
import { type User, type Role } from '../../types';

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (userData: any) => void;
  user: User | null;
}

const roles: Role['role_name'][] = ['Admin', 'Accountant', 'Cashier', 'Operator', 'Viewer'];

const initialFormData = {
  full_name: '',
  username: '',
  role: 'Operator' as Role['role_name'],
  is_active: true,
};

export const UserModal: React.FC<UserModalProps> = ({ isOpen, onClose, onSave, user }) => {
  const { t } = useAppContext();
  const [formData, setFormData] = useState<any>(initialFormData);

  useEffect(() => {
    if (user) {
      setFormData({
        full_name: user.full_name,
        username: user.username,
        role: user.role,
        is_active: user.is_active,
      });
    } else {
      setFormData(initialFormData);
    }
  }, [user, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
        const { checked } = e.target as HTMLInputElement;
        setFormData((prev: any) => ({ ...prev, [name]: checked }));
    } else {
        setFormData((prev: any) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg">
        <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center">
          <h3 className="text-xl font-semibold">{user ? t('edit_user') : t('add_user')}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <Icon name="Close" className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium">{t('full_name')}</label>
            <input type="text" name="full_name" value={formData.full_name} onChange={handleChange} required className="mt-1 w-full input-style" />
          </div>
          <div>
            <label className="block text-sm font-medium">{t('username')}</label>
            <input type="text" name="username" value={formData.username} onChange={handleChange} required className="mt-1 w-full input-style" />
          </div>
          <div>
            <label className="block text-sm font-medium">{t('role')}</label>
            <select name="role" value={formData.role} onChange={handleChange} className="mt-1 w-full input-style">
                {roles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="is_active" name="is_active" checked={formData.is_active} onChange={handleChange} className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
            <label htmlFor="is_active" className="text-sm font-medium">{t('active')}</label>
          </div>

          <div className="pt-2 flex justify-end gap-3">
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
