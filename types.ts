// This file defines the data structures for the Sarrafi system,
// mirroring the requested database schema design.

// --- Core Entities ---

/**
 * Represents the 'currencies' table.
 * Stores information about each supported currency.
 */
export interface Currency {
  currency_id: number;
  code: string; // e.g., AFN, USD, EUR
  name: string; // e.g., Afghani, US Dollar, Euro
  symbol: string; // e.g., ؋, $, €
  country: string;
}

/**
 * Represents the 'roles' table.
 * Defines user roles like Admin, Cashier, etc.
 */
export interface Role {
  role_id: number;
  role_name: 'Admin' | 'Accountant' | 'Cashier' | 'Operator' | 'Viewer';
  description: string;
}

/**
 * Represents the 'users' table.
 * Stores user account information.
 */
export interface User {
  user_id: number;
  username: string;
  email?: string;
  full_name: string;
  password_hash: string;
  profile_pic_url?: string;
  role_id: number; // Foreign Key to Role
  role: Role['role_name']; // Denormalized for UI convenience
  is_active: boolean;
  last_login: Date;
  created_at: Date;
}

// --- Customer Management (KYC) ---

export enum CustomerType {
  INDIVIDUAL = 'individual',
  CORPORATE = 'corporate',
}

/**
 * Represents the 'customers' table.
 * Stores customer information and KYC data.
 */
export interface Customer {
  customer_id: number;
  full_name: string;
  father_name?: string;
  tazkira_passport_no: string;
  phone_number: string;
  address: string;
  photo_url?: string;
  customer_type: CustomerType;
  kyc_status: 'pending' | 'verified' | 'rejected';
  created_at: Date;
}

/**
 * Represents the 'customer_accounts' table.
 * Manages customer balances for different currencies.
 * A customer can have multiple accounts, one for each currency.
 */
export interface CustomerAccount {
  account_id: number;
  customer_id: number; // Foreign Key to Customer
  currency_id: number; // Foreign Key to Currency
  balance: number; // Can be positive (credit) or negative (debit)
  last_updated: Date;
}

// --- Operations & Transactions ---

export enum TransactionType {
  BUY = 'buy',
  SELL = 'sell',
  EXCHANGE = 'exchange',
  INTERNAL_TRANSFER = 'internal_transfer',
  HAWALA_OUT = 'hawala_out',
  HAWALA_IN = 'hawala_in',
  CASHBOX_DEPOSIT = 'cashbox_deposit',
  CASHBOX_WITHDRAWAL = 'cashbox_withdrawal',
  BANK_DEPOSIT = 'bank_deposit',
  BANK_WITHDRAWAL = 'bank_withdrawal',
}

export enum TransactionStatus {
    SETTLED = 'settled',
    UNSETTLED = 'unsettled',
    // Fix: Added PENDING status to align with its usage in the Dashboard component.
    PENDING = 'pending',
    DEBTOR = 'debtor',
    CREDITOR = 'creditor',
}

/**
 * Represents the 'transactions' table.
 * A central log for all financial operations.
 */
export interface Transaction {
  transaction_id: number;
  document_no: string;
  transaction_type: TransactionType;
  status: TransactionStatus;
  customer_id: number; // Foreign Key to Customer
  amount_from: number;
  currency_from_id: number; // Foreign Key to Currency
  amount_to: number;
  currency_to_id: number; // Foreign Key to Currency
  exchange_rate: number;
  commission: number;
  final_amount: number;
  sender_details: string;
  receiver_details: string;
  description: string;
  transaction_date: Date;
  user_id: number; // Foreign Key to User (operator)
}

// --- Cash & Bank Management ---

/**
 * Represents the 'cashbox' table.
 * Stores the total balance for each currency in the physical cashbox.
 */
export interface Cashbox {
  cashbox_id: number;
  currency_id: number; // Foreign Key to Currency
  balance: number;
  last_updated: Date;
}

/**
 * Represents the 'bank_accounts' table.
 * Stores details of the company's bank accounts.
 */
export interface BankAccount {
  bank_account_id: number;
  bank_name: string;
  account_number: string;
  currency_id: number; // Foreign Key to Currency
  balance: number;
  last_updated: Date;
}


// --- Hawala System ---

export enum HawalaStatus {
    SENT = 'sent',
    RECEIVED = 'received',
    PENDING = 'pending',
    CANCELLED = 'cancelled',
}

/**
 * Represents the 'hawala_out' table for outgoing remittances.
 * Can be linked to a main transaction.
 */
export interface HawalaOut {
  hawala_out_id: number;
  transaction_id: number; // Foreign Key to Transaction
  hawala_no: string;
  sender_customer_id: number; // FK to Customer
  receiver_name: string;
  receiver_phone: string;
  destination_city: string;
  destination_country: string;
  agent_id?: number; // FK to an 'agents' table
  amount: number;
  currency_id: number; // FK to Currency
  commission: number;
  status: HawalaStatus;
  sent_date: Date;
  received_date?: Date;
}

/**
 * Represents the 'hawala_in' table for incoming remittances.
 */
export interface HawalaIn {
    hawala_in_id: number;
    transaction_id: number; // FK to Transaction
    hawala_no: string;
    sender_name: string;
    sender_location: string;
    receiver_customer_id: number; // FK to Customer
    amount: number;
    currency_id: number; // FK to Currency
    status: HawalaStatus;
    notified_date: Date;
    paid_out_date?: Date;
}

// --- Accounting ---

/**
 * Represents a single entry in the 'ledger_transactions' table (Journal).
 */
export interface JournalEntry {
  entry_id: number;
  transaction_id: number; // FK to Transaction
  account_name: string;
  debit: number;
  credit: number;
  entry_date: Date;
  description: string;
  currency_code: string;
}

// --- Auditing ---

export enum AuditLogAction {
    LOGIN = 'login',
    LOGOUT = 'logout',
    CREATE = 'create',
    UPDATE = 'update',
    DELETE = 'delete',
    BACKUP = 'backup',
}

export enum EntityType {
    CUSTOMER = 'customer',
    TRANSACTION = 'transaction',
    HAWALA = 'hawala',
    USER = 'user',
    SYSTEM = 'system',
}

/**
 * Represents the 'audit_logs' table.
 * Tracks user activities for security and compliance.
 */
export interface AuditLog {
  log_id: number;
  user_id: number; // Foreign Key to User
  username: string; // Denormalized for convenience
  action: AuditLogAction;
  entity_type: EntityType;
  entity_id?: number | string; // ID of the affected record (e.g., customer_id)
  details: string; // e.g., "Updated customer 'Najeebullah Ahmadi'"
  timestamp: Date;
}


// --- UI Specific Types ---

export interface NavItem {
  id: string;
  label: string;
  icon: string; // Corresponds to a key for an icon component
}
