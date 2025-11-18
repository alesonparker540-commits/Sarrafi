import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Dashboard } from './pages/Dashboard';
import { Customers } from './pages/Customers';
import { Transactions } from './pages/Transactions';
import { Hawala } from './pages/Hawala';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { AppContext, Language, Theme } from './context/AppContext';
import { translations } from './constants';
import { type NavItem, type User, type Transaction, type Customer, type HawalaOut, type AuditLog, AuditLogAction, EntityType, type JournalEntry, HawalaStatus } from './types';
import { Login } from './pages/Login';
import { ChangePasswordModal } from './components/modals/ChangePasswordModal';
import { useAppContext } from './hooks/useAppContext';
import { Icon } from './components/ui/Icon';
import { CustomerModal } from './components/modals/CustomerModal';
import { TransactionModal } from './components/modals/TransactionModal';
import { HawalaModal } from './components/modals/HawalaModal';
import { UserModal } from './components/modals/UserModal';
import { ConfirmationModal } from './components/modals/ConfirmationModal';
import { AuditLogPage } from './pages/AuditLog';
import { Register } from './pages/Register';
import { Welcome } from './pages/Welcome';
import { ProfilePictureModal } from './components/modals/ProfilePictureModal';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';


// --- Transaction Receipt Component ---
interface TransactionReceiptProps {
  transaction: Transaction;
  onClose: () => void;
  customers: Customer[];
}

const currencyMapReceipt: {[key: number]: string} = {1: 'AFN', 2: 'USD', 3: 'EUR', 4: 'PKR', 5: 'IRR', 6: 'AED' };

const TransactionReceipt: React.FC<TransactionReceiptProps> = ({ transaction, onClose, customers }) => {
  const { t, language } = useAppContext();
  const isRTL = language === 'dr' || language === 'ps';
  const customerName = customers.find(c => c.customer_id === transaction.customer_id)?.full_name || t('unknown_customer');

  const handlePrint = () => {
    window.print();
  };
  
  const handleDownloadPdf = () => {
    const receiptElement = document.getElementById("printable-receipt-area");
    if (receiptElement) {
        html2canvas(receiptElement, { scale: 2 }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a5');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const imgProps = pdf.getImageProperties(imgData);
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Receipt-${transaction.document_no}.pdf`);
        });
    }
  };

  const formatCurrency = (amount: number, currencyId: number) => {
    return `${new Intl.NumberFormat().format(amount)} ${currencyMapReceipt[currencyId]}`;
  };

  const receiptContent = (
    <>
        <div className="text-center mb-6">
            <h1 className="text-2xl font-bold">{t('sarrafi_name')}</h1>
            <p className="text-sm">{t('sarrafi_address')}</p>
            <p className="text-sm">{t('sarrafi_phone')}</p>
        </div>
        <div className="flex justify-between items-center mb-4 pb-2 border-b-2 border-dashed border-gray-400">
            <div><span className="font-semibold">{t('customer')}:</span> {customerName}</div>
            <div><span className="font-semibold">{t('receipt_no')}:</span> {transaction.document_no}</div>
        </div>
            <div className="flex justify-between items-center mb-6">
            <div><span className="font-semibold">{t('date')}:</span> {new Date(transaction.transaction_date).toLocaleString(isRTL ? 'fa-IR' : 'en-CA')}</div>
        </div>
        <table className="w-full mb-6 text-sm text-black">
            <tbody>
                <tr className="border-b border-gray-300"><td className="py-2 font-semibold">{t('type')}</td><td className="py-2 text-right rtl:text-left">{t(transaction.transaction_type)}</td></tr>
                <tr className="border-b border-gray-300"><td className="py-2 font-semibold">{t('amount_from')}</td><td className="py-2 text-right rtl:text-left font-mono">{formatCurrency(transaction.amount_from, transaction.currency_from_id)}</td></tr>
                <tr className="border-b border-gray-300"><td className="py-2 font-semibold">{t('amount_to')}</td><td className="py-2 text-right rtl:text-left font-mono">{formatCurrency(transaction.amount_to, transaction.currency_to_id)}</td></tr>
                <tr className="border-b border-gray-300"><td className="py-2 font-semibold">{t('exchange_rate')}</td><td className="py-2 text-right rtl:text-left font-mono">{transaction.exchange_rate}</td></tr>
                <tr className="border-b border-gray-300"><td className="py-2 font-semibold">{t('commission')}</td><td className="py-2 text-right rtl:text-left font-mono">{formatCurrency(transaction.commission, transaction.currency_to_id)}</td></tr>
                <tr className="bg-gray-100"><td className="py-2 font-bold text-base">{t('final_amount')}</td><td className="py-2 text-right rtl:text-left font-bold font-mono text-base">{formatCurrency(transaction.final_amount, transaction.currency_to_id)}</td></tr>
            </tbody>
        </table>
            <p className="text-xs text-gray-500 mb-8">{transaction.description}</p>
        <div className="flex justify-between items-center mt-16 pt-8">
            <div className="text-center w-1/2"><p className="border-t pt-2 border-gray-400">{t('cashier_signature')}</p></div>
            <div className="text-center w-1/2"><p className="border-t pt-2 border-gray-400">{t('customer_signature')}</p></div>
        </div>
    </>
  );

  return (
    <>
      {/* This version is for printing and PDF generation, positioned off-screen */}
      <div id="printable-receipt-area" className="fixed -left-[9999px] top-0 bg-white text-black p-6 w-[700px]">
        {receiptContent}
      </div>

      {/* This is the visible modal */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4 no-print">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg">
          <div className="p-4 border-b dark:border-gray-700 flex justify-between items-center">
            <h3 className="text-lg font-semibold">{t('receipt')}</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
              <Icon name="Close" className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6">
            <div className="text-center mb-6">
                <h1 className="text-2xl font-bold">{t('sarrafi_name')}</h1>
                <p className="text-sm text-gray-500">{t('sarrafi_address')}</p>
                <p className="text-sm text-gray-500">{t('sarrafi_phone')}</p>
            </div>
            <div className="flex justify-between items-center mb-4 pb-2 border-b-2 border-dashed">
                <div><span className="font-semibold">{t('customer')}:</span> {customerName}</div>
                <div><span className="font-semibold">{t('receipt_no')}:</span> {transaction.document_no}</div>
            </div>
              <div className="flex justify-between items-center mb-6">
                <div><span className="font-semibold">{t('date')}:</span> {new Date(transaction.transaction_date).toLocaleString(isRTL ? 'fa-IR' : 'en-CA')}</div>
            </div>
            <table className="w-full mb-6 text-sm">
                <tbody>
                    <tr className="border-b dark:border-gray-600"><td className="py-2 font-semibold">{t('type')}</td><td className="py-2 text-right rtl:text-left">{t(transaction.transaction_type)}</td></tr>
                    <tr className="border-b dark:border-gray-600"><td className="py-2 font-semibold">{t('amount_from')}</td><td className="py-2 text-right rtl:text-left font-mono">{formatCurrency(transaction.amount_from, transaction.currency_from_id)}</td></tr>
                    <tr className="border-b dark:border-gray-600"><td className="py-2 font-semibold">{t('amount_to')}</td><td className="py-2 text-right rtl:text-left font-mono">{formatCurrency(transaction.amount_to, transaction.currency_to_id)}</td></tr>
                    <tr className="border-b dark:border-gray-600"><td className="py-2 font-semibold">{t('exchange_rate')}</td><td className="py-2 text-right rtl:text-left font-mono">{transaction.exchange_rate}</td></tr>
                    <tr className="border-b dark:border-gray-600"><td className="py-2 font-semibold">{t('commission')}</td><td className="py-2 text-right rtl:text-left font-mono">{formatCurrency(transaction.commission, transaction.currency_to_id)}</td></tr>
                    <tr className="bg-gray-100 dark:bg-gray-700"><td className="py-2 font-bold text-base">{t('final_amount')}</td><td className="py-2 text-right rtl:text-left font-bold font-mono text-base">{formatCurrency(transaction.final_amount, transaction.currency_to_id)}</td></tr>
                </tbody>
            </table>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-8">{transaction.description}</p>
            <div className="flex justify-between items-center mt-16 pt-8">
                <div className="text-center w-1/2"><p className="border-t pt-2 border-gray-300 dark:border-gray-600">{t('cashier_signature')}</p></div>
                <div className="text-center w-1/2"><p className="border-t pt-2 border-gray-300 dark:border-gray-600">{t('customer_signature')}</p></div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-900/50 flex justify-end gap-3">
            <button onClick={handleDownloadPdf} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition">
                <Icon name="DocumentText" className="w-5 h-5" />
                {t('download_pdf')}
            </button>
            <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 transition">
              <Icon name="Printer" className="w-5 h-5" />
              {t('print')}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// --- Data Persistence Helpers ---
const loadFromLocalStorage = <T,>(key: string, defaultValue: T): T => {
    const saved = localStorage.getItem(key);
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (e) {
            console.error(`Error parsing localStorage key "${key}":`, e);
            return defaultValue;
        }
    }
    return defaultValue;
};

const saveToLocalStorage = <T,>(key: string, value: T) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error(`Error saving to localStorage key "${key}":`, e);
    }
};

type AuthView = 'welcome' | 'login' | 'register';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [language, setLanguage] = useState<Language>('dr');
  const [activePage, setActivePage] = useState<string>('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] = useState(false);
  const [isProfilePicModalOpen, setIsProfilePicModalOpen] = useState(false);
  const [transactionToPrint, setTransactionToPrint] = useState<Transaction | null>(null);
  
  const [authView, setAuthView] = useState<AuthView>('welcome');

  // --- Centralized State Management (with LocalStorage persistence) ---
  const [customers, setCustomers] = useState<Customer[]>(() => loadFromLocalStorage('sarrafi_customers', []));
  const [transactions, setTransactions] = useState<Transaction[]>(() => loadFromLocalStorage('sarrafi_transactions', []));
  const [hawalas, setHawalas] = useState<HawalaOut[]>(() => loadFromLocalStorage('sarrafi_hawalas', []));
  const [users, setUsers] = useState<User[]>(() => loadFromLocalStorage('sarrafi_users', []));
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => loadFromLocalStorage('sarrafi_auditLogs', []));
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() => loadFromLocalStorage('sarrafi_journal', []));

  // --- Modal States ---
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [isHawalaModalOpen, setIsHawalaModalOpen] = useState(false);
  const [editingHawala, setEditingHawala] = useState<HawalaOut | null>(null);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{ onConfirm: () => void; message: string } | null>(null);

  // --- App Initialization & Data Persistence ---
  useEffect(() => {
    // On initial load, check if any users exist.
    const storedUsers = loadFromLocalStorage('sarrafi_users', []);
    if (storedUsers.length > 0) {
      setUsers(storedUsers);
    }
    // Auth view is 'welcome' by default, which will handle routing.
  }, []);

  useEffect(() => { saveToLocalStorage('sarrafi_users', users); }, [users]);
  useEffect(() => { saveToLocalStorage('sarrafi_customers', customers); }, [customers]);
  useEffect(() => { saveToLocalStorage('sarrafi_transactions', transactions); }, [transactions]);
  useEffect(() => { saveToLocalStorage('sarrafi_hawalas', hawalas); }, [hawalas]);
  useEffect(() => { saveToLocalStorage('sarrafi_auditLogs', auditLogs); }, [auditLogs]);
  useEffect(() => { saveToLocalStorage('sarrafi_journal', journalEntries); }, [journalEntries]);


  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => {
        const newTheme = prevTheme === 'light' ? 'dark' : 'light';
        if (newTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        return newTheme;
    });
  }, []);

  const t = useCallback((key: string, params?: { [key: string]: string | number }) => {
    let translation = translations[key]?.[language] || key;
    if (params) {
        Object.keys(params).forEach(pKey => {
            translation = translation.replace(`{${pKey}}`, String(params[pKey]));
        });
    }
    return translation;
  }, [language]);
  
  const addAuditLog = useCallback((action: AuditLogAction, entity_type: EntityType, details: string, entity_id?: number | string, userForLog?: User) => {
    const user = userForLog || currentUser;
    if (!user) return;
    const newLog: AuditLog = {
        log_id: Date.now(),
        user_id: user.user_id,
        username: user.username,
        action,
        entity_type,
        entity_id,
        details,
        timestamp: new Date()
    };
    setAuditLogs(prevLogs => [newLog, ...prevLogs]);
  }, [currentUser]);


  const navItems: NavItem[] = useMemo(() => [
    { id: 'dashboard', label: t('dashboard'), icon: 'Home' },
    { id: 'customers', label: t('customers'), icon: 'Users' },
    { id: 'transactions', label: t('transactions'), icon: 'Repeat' },
    { id: 'hawala', label: t('hawala'), icon: 'Globe' },
    { id: 'reports', label: t('reports'), icon: 'BarChart' },
    { id: 'audit', label: t('audit_log'), icon: 'ClipboardList' },
    { id: 'settings', label: t('settings'), icon: 'Settings' },
  ], [t]);
  
  const contextValue = useMemo(() => ({
    theme,
    toggleTheme,
    language,
    setLanguage,
    t,
  }), [theme, toggleTheme, language, setLanguage, t]);

  const handleLogin = (username: string, password_hash: string) => {
      const user = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password_hash === password_hash);
      if (user) {
          setCurrentUser(user);
          setIsLoggedIn(true);
          setActivePage('dashboard');
          addAuditLog(AuditLogAction.LOGIN, EntityType.SYSTEM, 'User logged in successfully.', undefined, user);
      } else {
        alert(t('invalid_credentials'));
      }
  };
  const handleLogout = () => {
      addAuditLog(AuditLogAction.LOGOUT, EntityType.SYSTEM, 'User logged out.');
      setIsLoggedIn(false);
      setCurrentUser(null);
      setAuthView('welcome');
  };
  const handleOpenChangePassword = () => setIsChangePasswordModalOpen(true);
  const handleCloseChangePassword = () => setIsChangePasswordModalOpen(false);
  const handleOpenProfilePicModal = () => setIsProfilePicModalOpen(true);
  const handleCloseProfilePicModal = () => setIsProfilePicModalOpen(false);

  const handleCreateAdminUser = (userData: { full_name: string, username: string, password_hash: string, profile_pic_url?: string }) => {
    if (users.length > 0) {
        alert("An admin account already exists.");
        return;
    }
    const newAdmin: User = {
      user_id: 1,
      full_name: userData.full_name,
      username: userData.username,
      password_hash: userData.password_hash,
      profile_pic_url: userData.profile_pic_url,
      role_id: 1,
      role: 'Admin',
      is_active: true,
      created_at: new Date(),
      last_login: new Date()
    };
    setUsers([newAdmin]);
    setCurrentUser(newAdmin);
    setIsLoggedIn(true);
    setActivePage('dashboard');
    addAuditLog(AuditLogAction.CREATE, EntityType.USER, 'Initial admin user created and logged in.', 1, newAdmin);
  };
  
  const handleChangeProfilePicture = (base64Url: string) => {
    if (currentUser) {
        const updatedUser = { ...currentUser, profile_pic_url: base64Url };
        setCurrentUser(updatedUser);
        setUsers(users.map(u => u.user_id === currentUser.user_id ? updatedUser : u));
        addAuditLog(AuditLogAction.UPDATE, EntityType.USER, "Updated profile picture.", currentUser.user_id);
        handleCloseProfilePicModal();
    }
  };

  const handlePrintTransaction = (transaction: Transaction) => setTransactionToPrint(transaction);
  const handleCloseReceipt = () => setTransactionToPrint(null);
  const handlePrintPage = () => window.print();

  const openConfirmationModal = (onConfirm: () => void, message: string) => {
    setConfirmAction({ onConfirm, message });
    setIsConfirmModalOpen(true);
  };
  const closeConfirmationModal = () => {
    setIsConfirmModalOpen(false);
    setConfirmAction(null);
  };
  const handleConfirmAction = () => {
    if (confirmAction) {
      confirmAction.onConfirm();
      closeConfirmationModal();
    }
  };
  
  const generateUniqueId = () => Date.now() + Math.floor(Math.random() * 1000);

  const handleOpenCustomerModal = (customer: Customer | null) => {
    setEditingCustomer(customer);
    setIsCustomerModalOpen(true);
  };
  const handleCloseCustomerModal = () => {
    setIsCustomerModalOpen(false);
    setEditingCustomer(null);
  };
  const handleSaveCustomer = (customerData: Omit<Customer, 'customer_id' | 'created_at'> & { customer_id?: number }) => {
    if (editingCustomer) {
      setCustomers(customers.map(c => c.customer_id === editingCustomer.customer_id ? { ...c, ...customerData } as Customer : c));
      addAuditLog(AuditLogAction.UPDATE, EntityType.CUSTOMER, `Updated customer '${customerData.full_name}'.`, editingCustomer.customer_id);
    } else {
      const newId = generateUniqueId();
      const newCustomer: Customer = { ...customerData, customer_id: newId, created_at: new Date() };
      setCustomers([...customers, newCustomer]);
      addAuditLog(AuditLogAction.CREATE, EntityType.CUSTOMER, `Created new customer '${customerData.full_name}'.`, newId);
    }
    handleCloseCustomerModal();
  };
  const handleDeleteCustomer = (customerId: number) => {
    const customer = customers.find(c => c.customer_id === customerId);
    const onConfirm = () => {
      setCustomers(customers.filter(c => c.customer_id !== customerId));
      if (customer) {
        addAuditLog(AuditLogAction.DELETE, EntityType.CUSTOMER, `Deleted customer '${customer.full_name}'.`, customerId);
      }
    };
    openConfirmationModal(onConfirm, t('delete_customer_confirm'));
  };

  const handleOpenTransactionModal = (tx: Transaction | null) => {
      setEditingTransaction(tx);
      setIsTransactionModalOpen(true);
  };
  const handleCloseTransactionModal = () => {
      setIsTransactionModalOpen(false);
      setEditingTransaction(null);
  };
  const handleSaveTransaction = (txData: any) => {
      if (editingTransaction) {
          setTransactions(transactions.map(t => t.transaction_id === editingTransaction.transaction_id ? { ...t, ...txData } : t));
          addAuditLog(AuditLogAction.UPDATE, EntityType.TRANSACTION, `Updated transaction '${txData.document_no}'.`, editingTransaction.transaction_id);
      } else {
          const newId = generateUniqueId();
          const newDocNo = `TR-${Date.now().toString().slice(-6)}`;
          const newTx = { ...txData, document_no: newDocNo, transaction_id: newId, transaction_date: new Date(), user_id: currentUser?.user_id || 1 };
          setTransactions([newTx, ...transactions]);
          addAuditLog(AuditLogAction.CREATE, EntityType.TRANSACTION, `Created new transaction '${newDocNo}'.`, newId);
      }
      handleCloseTransactionModal();
  };
  const handleDeleteTransaction = (txId: number) => {
    const transaction = transactions.find(t => t.transaction_id === txId);
    const onConfirm = () => {
      setTransactions(transactions.filter(t => t.transaction_id !== txId));
      if (transaction) {
         addAuditLog(AuditLogAction.DELETE, EntityType.TRANSACTION, `Deleted transaction '${transaction.document_no}'.`, txId);
      }
    };
    openConfirmationModal(onConfirm, t('delete_transaction_confirm'));
  };

  const handleOpenHawalaModal = (hawala: HawalaOut | null) => {
    setEditingHawala(hawala);
    setIsHawalaModalOpen(true);
  };
  const handleCloseHawalaModal = () => {
      setIsHawalaModalOpen(false);
      setEditingHawala(null);
  };
  const handleSaveHawala = (hawalaData: any) => {
    if (editingHawala) {
        setHawalas(hawalas.map(h => h.hawala_out_id === editingHawala.hawala_out_id ? { ...h, ...hawalaData } : h));
        addAuditLog(AuditLogAction.UPDATE, EntityType.HAWALA, `Updated hawala '${hawalaData.hawala_no}'.`, editingHawala.hawala_out_id);
    } else {
        const newId = generateUniqueId();
        const newHawalaNo = `HW-${Date.now().toString().slice(-6)}`;
        const newHawala = { ...hawalaData, hawala_no: newHawalaNo, hawala_out_id: newId, transaction_id: generateUniqueId(), sent_date: new Date() };
        setHawalas([newHawala, ...hawalas]);
        addAuditLog(AuditLogAction.CREATE, EntityType.HAWALA, `Created new hawala '${newHawalaNo}'.`, newId);
    }
    handleCloseHawalaModal();
  };
  const handleDeleteHawala = (hawalaId: number) => {
    const hawala = hawalas.find(h => h.hawala_out_id === hawalaId);
    const onConfirm = () => {
      setHawalas(hawalas.filter(h => h.hawala_out_id !== hawalaId));
      if (hawala) {
          addAuditLog(AuditLogAction.DELETE, EntityType.HAWALA, `Deleted hawala '${hawala.hawala_no}'.`, hawalaId);
      }
    };
    openConfirmationModal(onConfirm, t('delete_hawala_confirm'));
  };

  const handleOpenUserModal = (user: User | null) => {
    setEditingUser(user);
    setIsUserModalOpen(true);
  };
  const handleCloseUserModal = () => {
      setIsUserModalOpen(false);
      setEditingUser(null);
  };
  const handleSaveUser = (userData: any) => {
      if (editingUser) {
          setUsers(users.map(u => u.user_id === editingUser.user_id ? { ...u, ...userData } : u));
          addAuditLog(AuditLogAction.UPDATE, EntityType.USER, `Updated user '${userData.username}'.`, editingUser.user_id);
      } else {
          const newId = generateUniqueId();
          // NOTE: In a real app, password would be handled securely
          const newUser = { ...userData, user_id: newId, password_hash: 'password123', last_login: new Date(), created_at: new Date() };
          setUsers([...users, newUser]);
          addAuditLog(AuditLogAction.CREATE, EntityType.USER, `Created new user '${userData.username}'.`, newId);
      }
      handleCloseUserModal();
  };
  const handleDeleteUser = (userId: number) => {
    const user = users.find(u => u.user_id === userId);
    const onConfirm = () => {
      setUsers(users.filter(u => u.user_id !== userId));
      if (user) {
          addAuditLog(AuditLogAction.DELETE, EntityType.USER, `Deleted user '${user.username}'.`, userId);
      }
    };
    openConfirmationModal(onConfirm, t('delete_user_confirm'));
  };
  
  const handleBackup = () => {
      const data = { customers, transactions, hawalas, users, journal: journalEntries, auditLogs };
      const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
      const link = document.createElement("a");
      link.href = jsonString;
      link.download = `sarrafi_backup_${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      addAuditLog(AuditLogAction.BACKUP, EntityType.SYSTEM, 'System database backup created.');
      alert(t('backup_successful'));
  };

  const dashboardStats = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const dailyTransactions = transactions.filter(tx => new Date(tx.transaction_date) >= today);
    const pendingHawalas = hawalas.filter(h => h.status === HawalaStatus.PENDING);
    
    const totalVolume = dailyTransactions.reduce((sum, tx) => {
      // A simple approximation, in a real app this needs proper currency conversion
      if (tx.currency_from_id === 2) { // USD
        return sum + tx.amount_from;
      }
      return sum;
    }, 0);

    return {
      totalCustomers: customers.length,
      dailyTransactions: dailyTransactions.length,
      pendingHawalas: pendingHawalas.length,
      totalVolume: totalVolume,
    };
  }, [customers, transactions, hawalas]);


  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard currentUser={currentUser} onViewAllTransactions={() => setActivePage('transactions')} recentTransactions={transactions.slice(0, 4)} stats={dashboardStats}/>;
      case 'customers':
        return <Customers customers={customers} onAdd={() => handleOpenCustomerModal(null)} onEdit={handleOpenCustomerModal} onDelete={handleDeleteCustomer} />;
      case 'transactions':
          return <Transactions transactions={transactions} customers={customers} onAdd={() => handleOpenTransactionModal(null)} onEdit={handleOpenTransactionModal} onDelete={handleDeleteTransaction} onPrintTransaction={handlePrintTransaction} />;
      case 'hawala':
          return <Hawala hawalas={hawalas} customers={customers} onAdd={() => handleOpenHawalaModal(null)} onEdit={handleOpenHawalaModal} onDelete={handleDeleteHawala} />;
      case 'reports':
          return <Reports journalEntries={journalEntries} />;
      case 'audit':
          return <AuditLogPage logs={auditLogs} users={users} />;
      case 'settings':
          return <Settings users={users} onAddUser={() => handleOpenUserModal(null)} onEditUser={handleOpenUserModal} onDeleteUser={handleDeleteUser} onBackup={handleBackup} onOpenChangePasswordModal={handleOpenChangePassword} />;
      default:
        return <Dashboard currentUser={currentUser} onViewAllTransactions={() => setActivePage('transactions')} recentTransactions={transactions.slice(0, 4)} stats={dashboardStats}/>;
    }
  };

  const isRTL = language === 'dr' || language === 'ps';

  if (!isLoggedIn) {
      return (
          <AppContext.Provider value={contextValue}>
              {authView === 'welcome' && <Welcome onNavigate={setAuthView} isRegisterDisabled={users.length > 0} />}
              {authView === 'login' && <Login onLogin={handleLogin} onNavigateToWelcome={() => setAuthView('welcome')} />}
              {authView === 'register' && <Register onRegister={handleCreateAdminUser} onNavigateToWelcome={() => setAuthView('welcome')} />}
          </AppContext.Provider>
      );
  }

  return (
    <AppContext.Provider value={contextValue}>
      <ChangePasswordModal isOpen={isChangePasswordModalOpen} onClose={handleCloseChangePassword} />
      <ProfilePictureModal isOpen={isProfilePicModalOpen} onClose={handleCloseProfilePicModal} onSave={handleChangeProfilePicture} />
      {transactionToPrint && <TransactionReceipt transaction={transactionToPrint} onClose={handleCloseReceipt} customers={customers} />}
      
      <CustomerModal isOpen={isCustomerModalOpen} onClose={handleCloseCustomerModal} onSave={handleSaveCustomer} customer={editingCustomer} />
      <TransactionModal isOpen={isTransactionModalOpen} onClose={handleCloseTransactionModal} onSave={handleSaveTransaction} transaction={editingTransaction} customers={customers} />
      <HawalaModal isOpen={isHawalaModalOpen} onClose={handleCloseHawalaModal} onSave={handleSaveHawala} hawala={editingHawala} customers={customers} />
      <UserModal isOpen={isUserModalOpen} onClose={handleCloseUserModal} onSave={handleSaveUser} user={editingUser} />
      <ConfirmationModal 
        isOpen={isConfirmModalOpen}
        onClose={closeConfirmationModal}
        onConfirm={handleConfirmAction}
        title={t('delete_confirmation_title')}
        message={confirmAction?.message || ''}
      />
      
      <div dir={isRTL ? 'rtl' : 'ltr'} className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
        <Sidebar navItems={navItems} activePage={activePage} setActivePage={setActivePage} onLogout={handleLogout} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header activePageTitle={navItems.find(item => item.id === activePage)?.label || 'Dashboard'} user={currentUser} onLogout={handleLogout} onOpenChangePasswordModal={handleOpenChangePassword} onOpenProfilePictureModal={handleOpenProfilePicModal} onPrintPage={handlePrintPage} />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-4 sm:p-6">
            {renderPage()}
          </main>
        </div>
      </div>
    </AppContext.Provider>
  );
};

export default App;