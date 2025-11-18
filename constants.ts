export const translations: { [key: string]: { [lang: string]: string } } = {
  // Sidebar & Header
  dashboard: { en: 'Dashboard', dr: 'داشبورد', ps: 'ډشبورډ' },
  customers: { en: 'Customers', dr: 'مشتریان', ps: 'پیرودونکي' },
  transactions: { en: 'Transactions', dr: 'معاملات', ps: 'معاملې' },
  hawala: { en: 'Hawala', dr: 'حواله جات', ps: 'حوالې' },
  reports: { en: 'Reports', dr: 'ګزارشات', ps: 'راپورونه' },
  settings: { en: 'Settings', dr: 'تنظیمات', ps: 'ترتیبات' },
  profile: { en: 'Profile', dr: 'پروفایل', ps: 'پروفایل' },
  logout: { en: 'Logout', dr: 'خروج', ps: 'وتل' },
  change_profile_picture: { en: 'Change Profile Picture', dr: 'تغییر عکس پروفایل', ps: 'د پروفایل انځور بدلول' },
  
  // Auth Flow
  welcome_to_sarrafi: { en: 'Welcome to Sarrafi', dr: 'به صرافی خوش آمدید', ps: 'صرافي ته ښه راغلاست' },
  login_existing_account: { en: 'Login to Existing Account', dr: 'ورود به حساب کاربری', ps: 'موجود حساب ته ننوځئ' },
  create_admin_account: { en: 'Create Admin Account', dr: 'ایجاد حساب مدیر', ps: 'د مدیر حساب جوړول' },
  account_setup_info: { en: 'The first user account will be the system administrator.', dr: 'اولین حساب کاربری به عنوان مدیر سیستم خواهد بود.', ps: 'لومړی کارن حساب به د سیسTتم مدیر وي.' },
  login_to_your_account: { en: 'Login to your account', dr: 'به حساب کاربری خود وارد شوید', ps: 'خپل حساب ته ننوځئ' },
  username: { en: 'Username', dr: 'نام کاربری', ps: 'کارن نوم' },
  password: { en: 'Password', dr: 'رمز عبور', ps: 'پټ نوم' },
  login: { en: 'Login', dr: 'ورود', ps: 'ننوتل' },
  setup_admin_account: { en: 'Setup Admin Account', dr: 'ایجاد حساب مدیر سیستم', ps: 'د مدیر حساب جوړول' },
  confirm_password: { en: 'Confirm Password', dr: 'تایید رمز عبور', ps: 'د پټ نوم تایید' },
  create_account: { en: 'Create Account', dr: 'ایجاد حساب', ps: 'حساب جوړ کړئ' },
  back_to_welcome: { en: 'Back to Welcome Screen', dr: 'بازگشت به صفحه اصلی', ps: 'اصلي پاڼې ته ستنیدل' },
  invalid_credentials: { en: 'Invalid username or password.', dr: 'نام کاربری یا رمز عبور نامعتبر است.', ps: 'د کارن نوم یا پټ نوم ناسم دی.' },
  upload_profile_picture: { en: 'Upload Profile Picture', dr: 'آپلود عکس پروفایل', ps: 'د پروفایل انځور پورته کول' },
  select_image: { en: 'Select Image', dr: 'انتخاب عکس', ps: 'انځور وټاکئ' },

  // Dashboard
  welcome_back: { en: 'Welcome Back', dr: 'خوش آمدید', ps: 'ښه راغلاست' },
  welcome_user: { en: 'Welcome, {name}', dr: '{name}، خوش آمدید', ps: '{name}، ښه راغلاست' },
  quick_stats: { en: 'Quick Statistics', dr: 'آمار سریع', ps: 'چټک احصایې' },
  total_customers: { en: 'Total Customers', dr: 'مجموعی مشتریان', ps: 'ټول پیرودونکي' },
  daily_transactions: { en: 'Daily Transactions', dr: 'معاملات روزانه', ps: 'ورځنۍ معاملې' },
  total_volume_usd: { en: 'Total Volume (USD)', dr: 'حجم کل (دالر)', ps: 'ټول حجم (ډالر)' },
  pending_hawalas: { en: 'Pending Hawalas', dr: 'حواله های منتظر', ps: 'انتظار حوالې' },
  cashbox_balances: { en: 'Cashbox Balances', dr: 'موجودی صندوق ها', ps: 'د صندوقونو موجودي' },
  currency: { en: 'Currency', dr: 'اسعار', ps: 'اسعار' },
  balance: { en: 'Balance', dr: 'موجودی', ps: 'موجودي' },
  recent_transactions: { en: 'Recent Transactions', dr: 'معاملات اخیر', ps: 'وروستۍ معاملې' },
  view_all: { en: 'View All', dr: 'مشاهده همه', ps: 'ټول وګورئ' },
  date: { en: 'Date', dr: 'تاریخ', ps: 'نیټه' },
  customer: { en: 'Customer', dr: 'مشتری', ps: 'پیرودونکی' },
  type: { en: 'Type', dr: 'نوعیت', ps: 'ډول' },
  amount: { en: 'Amount', dr: 'مقدار', ps: 'مقدار' },
  status: { en: 'Status', dr: 'وضعیت', ps: 'وضعیت' },
  unknown_customer: { en: 'Unknown Customer', dr: 'مشتری نامعلوم', ps: 'نامعلوم پیرودونکی' },


  // Customer Page
  customer_management: { en: 'Customer Management', dr: 'مدیریت مشتریان', ps: 'د پیرودونکو مدیریت' },
  add_new_customer: { en: 'Add New Customer', dr: 'ثبت مشتری جدید', ps: 'نوی پیرودونکی اضافه کړئ' },
  search_customers: { en: 'Search customers...', dr: 'جستجوی مشتریان...', ps: 'پیرودونکي وپلټئ...' },
  name: { en: 'Name', dr: 'نام', ps: 'نوم' },
  phone: { en: 'Phone', dr: 'شماره تماس', ps: 'د تلیفون شمیره' },
  kyc_status: { en: 'KYC Status', dr: 'وضعیت KYC', ps: 'د KYC وضعیت' },
  actions: { en: 'Actions', dr: 'عملیات', ps: 'عملیات' },
  verified: { en: 'Verified', dr: 'تایید شده', ps: 'تایید شوی' },
  pending: { en: 'Pending', dr: 'در انتظار', ps: 'انتظار' },
  no_customers_found: { en: 'No customers found matching your criteria.', dr: 'مشتری مطابق با معیارهای شما یافت نشد.', ps: 'ستاسو د معیارونو سره سم پیرودونکي ونه موندل شول.' },
  
  // Customer Modal & Deletion
  add_customer: { en: 'Add Customer', dr: 'ثبت مشتری', ps: 'پیرودونکی اضافه کړئ' },
  edit_customer: { en: 'Edit Customer', dr: 'ویرایش مشتری', ps: 'پیرودونکی سمول' },
  father_name: { en: "Father's Name", dr: 'نام پدر', ps: 'د پلار نوم' },
  tazkira_passport_no: { en: 'Tazkira/Passport No.', dr: 'شماره تذکره/پاسپورت', ps: 'د تذکرې/پاسپورټ شمیره' },
  address: { en: 'Address', dr: 'آدرس', ps: 'پته' },
  delete_customer_confirm: { en: 'Are you sure you want to delete this customer?', dr: 'آیا از حذف این مشتری مطمئن هستید؟', ps: 'ایا تاسو ډاډه یاست چې دا پیرودونکی حذف کړئ؟' },

  // Customer Filters
  filter_by_type: { en: 'Filter by Type', dr: 'فلتر بر اساس نوعیت', ps: 'د ډول له مخې فلټر کړئ' },
  filter_by_status: { en: 'Filter by Status', dr: 'فلتر بر اساس وضعیت', ps: 'د وضعیت له مخې فلټر کړئ' },
  all_types: { en: 'All Types', dr: 'همه نوعیت ها', ps: 'ټول ډولونه' },
  all_statuses: { en: 'All Statuses', dr: 'همه وضعیت ها', ps: 'ټول وضعیتونه' },
  individual: { en: 'Individual', dr: 'انفرادی', ps: 'انفرادي' },
  corporate: { en: 'Corporate', dr: 'شرکتی', ps: 'شرکتي' },
  customer_type: { en: 'Customer Type', dr: 'نوعیت مشتری', ps: 'د پیرودونکي ډول' },
  all: { en: 'All', dr: 'همه', ps: 'ټول' },
  clear_filters: { en: 'Clear Filters', dr: 'پاک کردن فلترها', ps: 'فلټرونه پاک کړئ' },

  // Transactions Page
  transaction_management: { en: 'Transaction Management', dr: 'مدیریت معاملات', ps: 'د معاملو مدیریت' },
  add_new_transaction: { en: 'Add New Transaction', dr: 'ثبت معامله جدید', ps: 'نوی معامله اضافه کړئ' },
  search_by_doc_or_customer: { en: 'Search by Doc No or Customer...', dr: 'جستجو بر اساس شماره سند یا مشتری...', ps: 'د سند شمېرې یا پیرودونکي له مخې لټون...' },
  filter_by_currency: { en: 'Filter by Currency', dr: 'فلتر بر اساس اسعار', ps: 'د اسعارو له مخې فلټر کړئ' },
  all_currencies: { en: 'All Currencies', dr: 'همه اسعار', ps: 'ټول اسعار' },
  start_date: { en: 'Start Date', dr: 'تاریخ شروع', ps: 'د پیل نیټه' },
  end_date: { en: 'End Date', dr: 'تاریخ ختم', ps: 'د پای نیټه' },
  document_no: { en: 'Doc No.', dr: 'شماره سند', ps: 'د سند شمېره' },
  amount_from: { en: 'Amount From', dr: 'مبلغ مبدا', ps: 'مبدا مبلغ' },
  amount_to: { en: 'Amount To', dr: 'مبلغ مقصد', ps: 'مقصد مبلغ' },
  no_transactions_found: { en: 'No transactions found matching your criteria.', dr: 'معامله ای مطابق با معیارهای شما یافت نشد.', ps: 'ستاسو د معیارونو سره سم هیڅ معامله ونه موندل شوه.' },
  
  // Transaction Modal & Deletion
  add_transaction: { en: 'Add Transaction', dr: 'ثبت معامله', ps: 'معامله اضافه کړئ' },
  edit_transaction: { en: 'Edit Transaction', dr: 'ویرایش معامله', ps: 'معامله سمول' },
  currency_from: { en: 'Currency From', dr: 'اسعار مبدا', ps: 'مبدا اسعار' },
  currency_to: { en: 'Currency To', dr: 'اسعار مقصد', ps: 'مقصد اسعار' },
  delete_transaction_confirm: { en: 'Are you sure you want to delete this transaction?', dr: 'آیا از حذف این معامله مطمئن هستید؟', ps: 'ایا تاسو ډاډه یاست چې دا معامله حذف کړئ؟' },

  // Reports Page
  journal: { en: 'Journal', dr: 'روزنامچه', ps: 'روزنامچه' },
  account: { en: 'Account', dr: 'حساب', ps: 'حساب' },
  debit: { en: 'Debit', dr: 'بدهکار', ps: 'پور' },
  credit: { en: 'Credit', dr: 'بستانکار', ps: 'قرض' },
  description: { en: 'Description', dr: 'توضیحات', ps: 'تفصیل' },
  export_to_csv: { en: 'Export to CSV', dr: 'صادر کردن به CSV', ps: 'CSV ته صادر کړئ' },
  no_journal_entries_found: { en: 'No journal entries found matching your criteria.', dr: 'هیچ ورودی روزنامچه مطابق با معیارهای شما یافت نشد.', ps: 'ستاسو د معیارونو سره سم د روزنامچې هیڅ ننوتل ونه موندل شول.' },

  // Settings Page
  user_management: { en: 'User Management', dr: 'مدیریت کاربران', ps: 'د کاروونکو مدیریت' },
  add_new_user: { en: 'کاربر جدید', dr: 'کاربر جدید', ps: 'نوی کاروونکی' },
  full_name: { en: 'Full Name', dr: 'نام کامل', ps: 'بشپړ نوم' },
  role: { en: 'Role', dr: 'نقش', ps: 'رول' },
  active: { en: 'Active', dr: 'فعال', ps: 'فعال' },
  inactive: { en: 'Inactive', dr: 'غیرفعال', ps: 'غیر فعال' },
  security: { en: 'Security', dr: 'امنیت', ps: 'امنیت' },
  change_password: { en: 'Change Password', dr: 'تغییر رمز عبور', ps: 'پټ نوم بدلول' },
  database_backup: { en: 'Database Backup', dr: 'پشتیبان گیری دیتابیس', ps: 'د ډیټابیس بیک اپ' },
  backup_now: { en: 'Backup Now', dr: 'اکنون پشتیبان بگیرید', ps: 'اوس بیک اپ واخلئ' },
  last_backup: { en: 'Last backup', dr: 'آخرین پشتیبان', ps: 'وروستی بیک اپ' },
  appearance: { en: 'Appearance', dr: 'ظاهر', ps: 'بڼه' },
  theme: { en: 'Theme', dr: 'پوسته', ps: 'تیم' },
  language: { en: 'Language', dr: 'زبان', ps: 'ژبه' },
  backup_successful: { en: 'Backup created successfully!', dr: 'پشتیبان‌گیری با موفقیت انجام شد!', ps: 'بیک اپ په بریالیتوب سره جوړ شو!' },
  
  // User Modal & Deletion
  add_user: { en: 'Add User', dr: 'ثبت کاربر', ps: 'کاروونکی اضافه کړئ' },
  edit_user: { en: 'Edit User', dr: 'ویرایش کاربر', ps: 'کاروونکی سمول' },
  delete_user_confirm: { en: 'Are you sure you want to delete this user?', dr: 'آیا از حذف این کاربر مطمئن هستید؟', ps: 'ایا تاسو ډاډه یاست چې دا کاروونکی حذف کړئ؟' },

  // Change Password Modal
  current_password: { en: 'Current Password', dr: 'رمز عبور فعلی', ps: 'اوسنی پټ نوم' },
  new_password: { en: 'New Password', dr: 'رمز عبور جدید', ps: 'نوی پټ نوم' },
  confirm_new_password: { en: 'Confirm New Password', dr: 'تایید رمز عبور جدید', ps: 'د نوي پټ نوم تایید' },
  passwords_do_not_match: { en: 'Passwords do not match.', dr: 'رمزهای عبور مطابقت ندارند.', ps: 'پټ نومونه سمون نه خوري.' },
  password_too_short: { en: 'Password must be at least 8 characters long.', dr: 'رمز عبور باید حداقل ۸ حرف باشد.', ps: 'پټ نوم باید لږ تر لږه ۸ توري وي.' },
  password_changed_successfully: { en: 'Password changed successfully.', dr: 'رمز عبور با موفقیت تغییر کرد.', ps: 'پټ نوم په بریالیتوب سره بدل شو.' },
  cancel: { en: 'Cancel', dr: 'لغو', ps: 'کنسل' },
  save_changes: { en: 'Save Changes', dr: 'ذخیره تغییرات', ps: 'بدلونونه خوندي کړئ' },

  // Hawala Page
  outgoing_hawala: { en: 'Outgoing Hawala', dr: 'حواله صادره', ps: 'صادره حواله' },
  incoming_hawala: { en: 'Incoming Hawala', dr: 'حواله وارده', ps: 'وارده حواله' },
  new_hawala: { en: 'New Hawala', dr: 'حواله جدید', ps: 'نوی حواله' },
  hawala_no: { en: 'Hawala No.', dr: 'شماره حواله', ps: 'د حوالې شمیره' },
  sender: { en: 'Sender', dr: 'فرستنده', ps: 'لیږونکی' },
  receiver: { en: 'Receiver', dr: 'گیرنده', ps: 'ترلاسه کوونکی' },
  search_by_hawala_no_or_name: { en: 'Search by Hawala No. or Name...', dr: 'جستجو بر اساس شماره حواله یا نام...', ps: 'د حوالې شمېرې یا نوم له مخې لټون...' },
  no_hawalas_found: { en: 'No hawalas found matching your criteria.', dr: 'حواله ای مطابق با معیارهای شما یافت نشد.', ps: 'ستاسو د معیارونو سره سم هیڅ حواله ونه موندل شوه.' },

  
  // Hawala Modal & Deletion
  add_hawala: { en: 'Add Hawala', dr: 'ثبت حواله', ps: 'حواله اضافه کړئ' },
  edit_hawala: { en: 'Edit Hawala', dr: 'ویرایش حواله', ps: 'حواله سمول' },
  receiver_name: { en: "Receiver's Name", dr: 'نام گیرنده', ps: 'د ترلاسه کوونکي نوم' },
  receiver_phone: { en: "Receiver's Phone", dr: 'تلفن گیرنده', ps: 'د ترلاسه کوونکي تلیفون' },
  destination_city: { en: 'Destination City', dr: 'شهر مقصد', ps: 'مقصد ښار' },
  destination_country: { en: 'Destination Country', dr: 'کشور مقصد', ps: 'مقصد هیواد' },
  delete_hawala_confirm: { en: 'Are you sure you want to delete this hawala?', dr: 'آیا از حذف این حواله مطمئن هستید؟', ps: 'ایا تاسو ډاډه یاست چې دا حواله حذف کړئ؟' },
  
  // Receipt
  receipt: { en: 'Receipt', dr: 'رسید', ps: 'رسید' },
  receipt_no: { en: 'Receipt No.', dr: 'شماره رسید', ps: 'د رسید شمیره' },
  sarrafi_name: { en: 'Sarrafi Exchange', dr: 'صرافی', ps: 'صرافي' },
  sarrafi_address: { en: 'Sarai Shahzada, Kabul, Afghanistan', dr: 'سرای شهزاده، کابل، افغانستان', ps: 'سرای شهزاده، کابل، افغانستان' },
  sarrafi_phone: { en: 'Phone: +93 (0) 20 123 4567', dr: 'تلفن: +۹۳ (۰) ۲۰ ۱۲۳ ۴۵۶۷', ps: 'تلیفون: +۹۳ (۰) ۲۰ ۱۲۳ ۴۵۶۷' },
  cashier_signature: { en: "Cashier's Signature", dr: 'امضای صندوق دار', ps: 'د صندوق دار لاسلیک' },
  customer_signature: { en: "Customer's Signature", dr: 'امضای مشتری', ps: 'د پیرودونکي لاسلیک' },
  print: { en: 'Print', dr: 'چاپ', ps: 'چاپ' },
  download_pdf: { en: 'Download PDF', dr: 'دانلود PDF', ps: 'PDF ډاونلوډ کړئ' },
  exchange_rate: { en: 'Exchange Rate', dr: 'نرخ تبادله', ps: 'د تبادلې نرخ' },
  commission: { en: 'Commission', dr: 'کمیشن', ps: 'کمیشن' },
  final_amount: { en: 'Final Amount', dr: 'مبلغ نهایی', ps: 'وروستی مبلغ' },

  // Transaction Types
  buy: { en: 'Buy', dr: 'خرید', ps: 'پیرودنه' },
  sell: { en: 'Sell', dr: 'فروش', ps: 'پلورل' },
  exchange: { en: 'Exchange', dr: 'تبدیل', ps: 'تبادله' },
  internal_transfer: { en: 'Internal Transfer', dr: 'انتقال داخلی', ps: 'داخلي لیږد' },
  hawala_out: { en: 'Hawala Out', dr: 'حواله صادره', ps: 'صادره حواله' },
  hawala_in: { en: 'Hawala In', dr: 'حواله وارده', ps: 'وارده حواله' },
  cashbox_deposit: { en: 'Cashbox Deposit', dr: 'ورودی به صندوق', ps: 'صندوق ته ورودی' },
  cashbox_withdrawal: { en: 'Cashbox Withdrawal', dr: 'خروجی از صندوق', ps: 'صندوق څخه وتل' },

  // Generic Statuses
  settled: { en: 'Settled', dr: 'تسویه شده', ps: 'تصفیه شوی' },
  unsettled: { en: 'Unsettled', dr: 'ناتسویه', ps: 'ناتصفیه شوی' },
  debtor: { en: 'Debtor', dr: 'بدهکار', ps: 'پوروړی' },
  creditor: { en: 'Creditor', dr: 'قرضدار' },
  sent: { en: 'Sent', dr: 'ارسال شده', ps: 'استول شوی' },
  received: { en: 'Received', dr: 'دریافت شده', ps: 'ترلاسه شوی' },
  cancelled: { en: 'Cancelled', dr: 'لغو شده', ps: 'لغوه شوی' },

  // Confirmation Modal
  delete_confirmation_title: { en: 'Confirm Deletion', dr: 'تایید حذف', ps: 'د حذف تایید' },
  yes_delete_it: { en: 'Yes, Delete It', dr: 'بلی، حذف شود', ps: 'هو، حذف یې کړئ' },
  
  // Audit Log
  audit_log: { en: 'Audit Log', dr: 'لاگ فعالیت‌ها', ps: 'د فعالیت لاګ' },
  user_activity_log: { en: 'User Activity Log', dr: 'لاگ فعالیت کاربران', ps: 'د کارونکي فعالیت لاګ' },
  filter_by_user: { en: 'Filter by User', dr: 'فلتر بر اساس کاربر', ps: 'د کارونکي له مخې فلټر' },
  filter_by_action: { en: 'Filter by Action', dr: 'فلتر بر اساس عملیات', ps: 'د عمل له مخې فلټر' },
  all_users: { en: 'All Users', dr: 'تمام کاربران', ps: 'ټول کارونکي' },
  all_actions: { en: 'All Actions', dr: 'تمام عملیات', ps: 'ټول عملونه' },
  action: { en: 'Action', dr: 'عملیات', ps: 'عمل' },
  details: { en: 'Details', dr: 'جزئیات', ps: 'تفصیلات' },
  timestamp: { en: 'Timestamp', dr: 'زمان', ps: 'وخت' },
  no_logs_found: { en: 'No activity logs found matching your criteria.', dr: 'هیچ لاگ فعالیتی مطابق با معیارهای شما یافت نشد.', ps: 'ستاسو د معیارونو سره سم د فعالیت هیڅ لاګ ونه موندل شو.' },
  create: { en: 'Create', dr: 'ایجاد', ps: 'جوړول' },
  update: { en: 'Update', dr: 'ویرایش', ps: 'سمول' },
  delete: { en: 'Delete', dr: 'حذف', ps: 'حذف' },
  backup: { en: 'Backup', dr: 'پشتیبان‌گیری', ps: 'بیک اپ' },
  
  // Contextual Print
  print_page: { en: 'Print Page', dr: 'چاپ صفحه', ps: 'پاڼه چاپ کړئ' },
};
// Journal Descriptions
translations['journal_buy_usd_afn'] = { en: 'Buy USD for AFN', dr: 'خرید دالر در مقابل افغانی', ps: 'د افغانیو په مقابل کې ډالر پیرود' };
translations['journal_hawala_dubai'] = { en: 'Hawala to Dubai', dr: 'حواله به دبی', ps: 'دوبۍ ته حواله' };
translations['journal_sell_afn_usd'] = { en: 'Sell AFN for USD', dr: 'فروش افغانی در مقابل دالر', ps: 'د ډالرو په مقابل کې افغانۍ پلورل' };