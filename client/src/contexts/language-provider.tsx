import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface LanguageContextType {
  language: string;
  setLanguage: (language: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<string, Record<string, string>> = {
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.qr_codes': 'QR Codes',
    'nav.analytics': 'Analytics',
    'nav.admin': 'Admin',
    'nav.api_docs': 'API Docs',
    'nav.profile': 'Profile',
    'nav.logout': 'Logout',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.create': 'Create',
    'common.search': 'Search',
    'common.name': 'Name',
    'common.email': 'Email',
    'common.password': 'Password',
    'common.confirm_password': 'Confirm Password',
    'common.full_name': 'Full Name',
    
    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.description': 'Welcome back! Here\'s your QR code analytics overview.',
    'dashboard.total_qr_codes': 'Total QR Codes',
    'dashboard.total_scans': 'Total Scans',
    'dashboard.monthly_scans': 'Monthly Scans',
    'dashboard.remaining_quota': 'Remaining Quota',
    'dashboard.recent_activity': 'Recent Activity',
    'dashboard.quick_stats': 'Quick Stats',
    'dashboard.scan_trends': 'Scan Trends (7 days)',
    
    // QR Codes
    'qr.title': 'QR Codes',
    'qr.description': 'Create and manage your QR codes with detailed analytics',
    'qr.create_new': 'Create New QR Code',
    'qr.destination_url': 'Destination URL',
    'qr.category': 'Category',
    'qr.scan_count': 'Scans',
    'qr.created_at': 'Created',
    'qr.status': 'Status',
    'qr.active': 'Active',
    'qr.inactive': 'Inactive',
    'qr.actions': 'Actions',
    'qr.edit': 'Edit',
    'qr.delete': 'Delete',
    'qr.view_analytics': 'View Analytics',
    'qr.no_codes': 'No QR codes found',
    'qr.create_first': 'Create your first QR code to get started',
    
    // Analytics
    'analytics.title': 'Analytics',
    'analytics.description': 'Comprehensive analytics and insights for your QR codes',
    'analytics.overview': 'Overview',
    'analytics.scan_trends': 'Scan Trends',
    'analytics.device_breakdown': 'Device Breakdown',
    'analytics.top_qr_codes': 'Top QR Codes',
    'analytics.recent_scans': 'Recent Scans',
    'analytics.country': 'Country',
    'analytics.city': 'City',
    'analytics.device': 'Device',
    'analytics.browser': 'Browser',
    'analytics.scanned_at': 'Scanned At',
    'analytics.no_data': 'No analytics data available',
    'analytics.generate_scans': 'Generate scans to see analytics data',
    
    // Admin
    'admin.title': 'Admin Panel',
    'admin.description': 'Manage users, activation keys, and system settings.',
    'admin.users': 'Users',
    'admin.activation_keys': 'Activation Keys',
    'admin.notifications': 'Notifications',
    'admin.system_stats': 'System Stats',
    'admin.total_users': 'Total Users',
    'admin.total_activation_keys': 'Total Activation Keys',
    'admin.role': 'Role',
    'admin.quota': 'Quota',
    'admin.used_quota': 'Used Quota',
    'admin.created_at': 'Created At',
    
    // Auth
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.logout': 'Logout',
    'auth.welcome_back': 'Welcome Back',
    'auth.sign_in_account': 'Sign in to your account',
    'auth.create_account': 'Create your account',
    'auth.already_have_account': 'Already have an account?',
    'auth.dont_have_account': 'Don\'t have an account?',
    'auth.login_success': 'Logged in successfully',
    'auth.register_success': 'Account created successfully',
    'auth.invalid_credentials': 'Invalid credentials',
    
    // API Docs
    'docs.title': 'API Documentation',
    'docs.description': 'Comprehensive API reference organized by category with detailed examples for integration.',
    'docs.authentication': 'Authentication',
    'docs.auth_description': 'All API requests (except public QR redirect and register/login) require authentication using a Bearer token.',
    'docs.auth_note': 'Admin endpoints use the same JWT token from login. The system automatically checks if the user has admin privileges.',
    'docs.copied': 'Copied!',
    'docs.curl_copied': 'cURL command copied to clipboard',
    'docs.navigation.title': 'Navigation',
    
    // Language
    'language.english': 'English',
    'language.russian': 'Русский',
    'language.switch_to_russian': 'Switch to Russian',
    'language.switch_to_english': 'Switch to English',
    
    // Not Found
    'notfound.title': '404 Page Not Found',
    'notfound.description': 'Did you forget to add the page to the router?',
    
    // Sidebar
    'sidebar.app_name': 'QR Analytics',
    'sidebar.app_subtitle': 'Professional',
    
    // Common UI
    'ui.no_results': 'No results found',
    'ui.try_adjusting': 'Try adjusting your search criteria',
    'ui.mark_all_read': 'Mark all read',
    'ui.no_notifications': 'No notifications yet',
    'ui.all_actions': 'All Actions',
    'ui.limit': 'Limit',
    'ui.refresh': 'Refresh',
    'ui.search_placeholder': 'Search...',
    'ui.admin': 'Admin',
    'ui.action': 'Action',
    'ui.resource': 'Resource',
    'ui.details': 'Details',
    'ui.ip_address': 'IP Address',
    'ui.time': 'Time',
    'ui.no_activity_logs': 'No activity logs found',
    
    // API Documentation
    'docs.auth.title': 'Authentication',
    'docs.auth.description': 'All API requests (except public QR redirect and register/login) require authentication using a Bearer token. Include the token in the Authorization header:',
    'docs.auth.note': 'Admin endpoints use the same JWT token from login. The system automatically checks if the user has admin privileges.',
    'docs.user_auth.title': 'User Authentication & Management',
    'docs.user_auth.description': 'User registration, login, profile management and authentication',
    'docs.qr_management.title': 'QR Code Management',
    'docs.qr_management.description': 'Create, update, delete and manage QR codes with full customization',
    'docs.analytics.title': 'Analytics & Reporting',
    'docs.analytics.description': 'Comprehensive analytics and scan tracking for QR codes',
    'docs.activation_keys.title': 'Activation Keys',
    'docs.activation_keys.description': 'Use activation keys to expand QR code quotas',
    'docs.notifications.title': 'Notifications',
    'docs.notifications.description': 'Manage user notifications and system messages',
    'docs.admin_panel.title': 'Admin Panel',
    'docs.admin_panel.description': 'Administrative functions (requires admin role)',
    'docs.admin_panel.note': 'All admin endpoints require user to have \'admin\' role',
    'docs.admin_monitoring.title': 'Admin Monitoring & Security',
    'docs.admin_monitoring.description': 'Admin activity logging and session monitoring',
    'docs.admin_monitoring.note': 'Security monitoring endpoints for administrators',
    'docs.qr_styling.title': 'QR Code Styling Options',
    'docs.qr_styling.dot_types': 'Dot Types',
    'docs.qr_styling.corner_types': 'Corner Square Types',
    'docs.qr_styling.error_levels': 'Error Correction Levels',
    'docs.qr_styling.gradient_types': 'Gradient Types',
    'docs.error_responses.title': 'Response Format & Error Codes',
    'docs.error_responses.description': 'All API responses follow a consistent JSON format:',
    'docs.error_responses.status_codes': 'HTTP Status Codes',
    'docs.error_responses.security_features': 'Security Features',
    'docs.endpoints.register': 'Create a new user account',
    'docs.endpoints.login': 'Authenticate user and get JWT token',
    'docs.endpoints.me': 'Get current authenticated user information',
    'docs.endpoints.profile': 'Update user profile information',
    'docs.endpoints.change_password': 'Change user password',
    'docs.endpoints.logout': 'Logout user (deactivates admin session if admin)',
    'docs.endpoints.get_qr_codes': 'Get all QR codes for authenticated user',
    'docs.endpoints.create_qr_code': 'Create a new QR code with styling options',
    'docs.endpoints.update_qr_code': 'Update all fields of an existing QR code',
    'docs.endpoints.patch_qr_code': 'Partially update specific fields of a QR code',
    'docs.endpoints.delete_qr_code': 'Delete a QR code (user must own it)',
    'docs.endpoints.qr_redirect': 'Public endpoint for QR code scanning (redirects to destination)',
    'docs.endpoints.dashboard': 'Get overview statistics for authenticated user',
    'docs.endpoints.charts': 'Get chart data for time periods (7d, 30d, 90d)',
    'docs.endpoints.qr_analytics': 'Get detailed analytics for specific QR code',
    'docs.endpoints.scans': 'Get paginated list of recent scans with filtering',
    'docs.endpoints.use_key': 'Use an activation key to increase QR code quota',
    'docs.endpoints.get_notifications': 'Get all notifications for authenticated user',
    'docs.endpoints.read_notification': 'Mark specific notification as read',
    'docs.endpoints.read_all_notifications': 'Mark all notifications as read',
    'docs.endpoints.admin_users': 'Get list of all users in the system',
    'docs.endpoints.admin_update_user': 'Update user information, role, or quota',
    'docs.endpoints.admin_delete_user': 'Delete user account (cannot delete own account)',
    'docs.endpoints.admin_reset_password': 'Reset user password and send notification',
    'docs.endpoints.admin_get_keys': 'Get all activation keys',
    'docs.endpoints.admin_create_key': 'Create new activation key',
    'docs.endpoints.admin_create_notification': 'Create notification for users',
    'docs.endpoints.admin_delete_notification': 'Delete notification',
    'docs.endpoints.admin_stats': 'Get overall system statistics',
    'docs.endpoints.admin_activity_logs': 'Get admin activity logs for security monitoring',
    'docs.endpoints.admin_sessions': 'Get active admin sessions',
    'docs.endpoints.admin_admin_stats': 'Get admin session and activity statistics',
    'docs.navigation.title': 'Navigation',
  },
  ru: {
    // Navigation
    'nav.dashboard': 'Панель управления',
    'nav.qr_codes': 'QR коды',
    'nav.analytics': 'Аналитика',
    'nav.admin': 'Админ',
    'nav.api_docs': 'API документация',
    'nav.profile': 'Профиль',
    'nav.logout': 'Выйти',
    
    // Common
    'common.loading': 'Загрузка...',
    'common.error': 'Ошибка',
    'common.success': 'Успешно',
    'common.cancel': 'Отмена',
    'common.save': 'Сохранить',
    'common.delete': 'Удалить',
    'common.edit': 'Редактировать',
    'common.create': 'Создать',
    'common.search': 'Поиск',
    'common.name': 'Название',
    'common.email': 'Email',
    'common.password': 'Пароль',
    'common.confirm_password': 'Подтвердите пароль',
    'common.full_name': 'Полное имя',
    
    // Dashboard
    'dashboard.title': 'Панель управления',
    'dashboard.description': 'Добро пожаловать! Вот обзор аналитики ваших QR кодов.',
    'dashboard.total_qr_codes': 'Всего QR кодов',
    'dashboard.total_scans': 'Всего сканирований',
    'dashboard.monthly_scans': 'Сканирований в месяц',
    'dashboard.remaining_quota': 'Оставшаяся квота',
    'dashboard.recent_activity': 'Последняя активность',
    'dashboard.quick_stats': 'Быстрая статистика',
    'dashboard.scan_trends': 'Тренды сканирований (7 дней)',
    
    // QR Codes
    'qr.title': 'QR коды',
    'qr.description': 'Создавайте и управляйте своими QR кодами с подробной аналитикой',
    'qr.create_new': 'Создать новый QR код',
    'qr.destination_url': 'URL назначения',
    'qr.category': 'Категория',
    'qr.scan_count': 'Сканирований',
    'qr.created_at': 'Создан',
    'qr.status': 'Статус',
    'qr.active': 'Активен',
    'qr.inactive': 'Неактивен',
    'qr.actions': 'Действия',
    'qr.edit': 'Редактировать',
    'qr.delete': 'Удалить',
    'qr.view_analytics': 'Посмотреть аналитику',
    'qr.no_codes': 'QR коды не найдены',
    'qr.create_first': 'Создайте свой первый QR код для начала работы',
    
    // Analytics
    'analytics.title': 'Аналитика',
    'analytics.description': 'Комплексная аналитика и статистика для ваших QR кодов',
    'analytics.overview': 'Обзор',
    'analytics.scan_trends': 'Тренды сканирований',
    'analytics.device_breakdown': 'Разбивка по устройствам',
    'analytics.top_qr_codes': 'Топ QR кодов',
    'analytics.recent_scans': 'Последние сканирования',
    'analytics.country': 'Страна',
    'analytics.city': 'Город',
    'analytics.device': 'Устройство',
    'analytics.browser': 'Браузер',
    'analytics.scanned_at': 'Отсканировано',
    'analytics.no_data': 'Нет данных аналитики',
    'analytics.generate_scans': 'Создайте сканирования для просмотра аналитики',
    
    // Admin
    'admin.title': 'Панель администратора',
    'admin.description': 'Управление пользователями, ключами активации и системными настройками.',
    'admin.users': 'Пользователи',
    'admin.activation_keys': 'Ключи активации',
    'admin.notifications': 'Уведомления',
    'admin.system_stats': 'Системная статистика',
    'admin.total_users': 'Всего пользователей',
    'admin.total_activation_keys': 'Всего ключей активации',
    'admin.role': 'Роль',
    'admin.quota': 'Квота',
    'admin.used_quota': 'Использованная квота',
    'admin.created_at': 'Создан',
    
    // Auth
    'auth.login': 'Войти',
    'auth.register': 'Зарегистрироваться',
    'auth.logout': 'Выйти',
    'auth.welcome_back': 'Добро пожаловать',
    'auth.sign_in_account': 'Войдите в свой аккаунт',
    'auth.create_account': 'Создайте свой аккаунт',
    'auth.already_have_account': 'Уже есть аккаунт?',
    'auth.dont_have_account': 'Нет аккаунта?',
    'auth.login_success': 'Вход выполнен успешно',
    'auth.register_success': 'Аккаунт создан успешно',
    'auth.invalid_credentials': 'Неверные учетные данные',
    
    // API Docs
    'docs.title': 'Документация API',
    'docs.description': 'Полная справочная документация API, организованная по категориям с подробными примерами для интеграции.',
    'docs.authentication': 'Аутентификация',
    'docs.auth_description': 'Все API запросы (кроме публичного перенаправления QR и регистрации/входа) требуют аутентификации с помощью Bearer токена.',
    'docs.auth_note': 'Административные эндпоинты используют тот же JWT токен от входа. Система автоматически проверяет, есть ли у пользователя права администратора.',
    'docs.copied': 'Скопировано!',
    'docs.curl_copied': 'cURL команда скопирована в буфер обмена',
    'docs.navigation.title': 'Навигация',
    
    // Language
    'language.english': 'English',
    'language.russian': 'Русский',
    'language.switch_to_russian': 'Переключиться на русский',
    'language.switch_to_english': 'Switch to English',
    
    // Not Found
    'notfound.title': '404 Страница не найдена',
    'notfound.description': 'Забыли добавить страницу в роутер?',
    
    // Sidebar
    'sidebar.app_name': 'QR Аналитика',
    'sidebar.app_subtitle': 'Профессиональная',
    
    // Common UI
    'ui.no_results': 'Результаты не найдены',
    'ui.try_adjusting': 'Попробуйте изменить критерии поиска',
    'ui.mark_all_read': 'Отметить все как прочитанные',
    'ui.no_notifications': 'Пока нет уведомлений',
    'ui.all_actions': 'Все действия',
    'ui.limit': 'Лимит',
    'ui.refresh': 'Обновить',
    'ui.search_placeholder': 'Поиск...',
    'ui.admin': 'Админ',
    'ui.action': 'Действие',
    'ui.resource': 'Ресурс',
    'ui.details': 'Детали',
    'ui.ip_address': 'IP адрес',
    'ui.time': 'Время',
    'ui.no_activity_logs': 'Журналы активности не найдены',
    
    // API Documentation
    'docs.auth.title': 'Аутентификация',
    'docs.auth.description': 'Все API запросы (кроме публичного перенаправления QR и регистрации/входа) требуют аутентификации с помощью Bearer токена. Включите токен в заголовок Authorization:',
    'docs.auth.note': 'Административные эндпоинты используют тот же JWT токен от входа. Система автоматически проверяет, есть ли у пользователя права администратора.',
    'docs.user_auth.title': 'Аутентификация и управление пользователями',
    'docs.user_auth.description': 'Регистрация пользователей, вход, управление профилем и аутентификация',
    'docs.qr_management.title': 'Управление QR кодами',
    'docs.qr_management.description': 'Создание, обновление, удаление и управление QR кодами с полной настройкой',
    'docs.analytics.title': 'Аналитика и отчеты',
    'docs.analytics.description': 'Комплексная аналитика и отслеживание сканирований QR кодов',
    'docs.activation_keys.title': 'Ключи активации',
    'docs.activation_keys.description': 'Используйте ключи активации для расширения квот QR кодов',
    'docs.notifications.title': 'Уведомления',
    'docs.notifications.description': 'Управление уведомлениями пользователей и системными сообщениями',
    'docs.admin_panel.title': 'Панель администратора',
    'docs.admin_panel.description': 'Административные функции (требуется роль администратора)',
    'docs.admin_panel.note': 'Все административные эндпоинты требуют, чтобы у пользователя была роль \'admin\'',
    'docs.admin_monitoring.title': 'Мониторинг администраторов и безопасность',
    'docs.admin_monitoring.description': 'Журналирование активности администраторов и мониторинг сессий',
    'docs.admin_monitoring.note': 'Эндпоинты мониторинга безопасности для администраторов',
    'docs.qr_styling.title': 'Опции стилизации QR кодов',
    'docs.qr_styling.dot_types': 'Типы точек',
    'docs.qr_styling.corner_types': 'Типы угловых квадратов',
    'docs.qr_styling.error_levels': 'Уровни исправления ошибок',
    'docs.qr_styling.gradient_types': 'Типы градиентов',
    'docs.error_responses.title': 'Формат ответов и коды ошибок',
    'docs.error_responses.description': 'Все API ответы следуют единому JSON формату:',
    'docs.error_responses.status_codes': 'HTTP коды состояния',
    'docs.error_responses.security_features': 'Функции безопасности',
    'docs.endpoints.register': 'Создать новый аккаунт пользователя',
    'docs.endpoints.login': 'Аутентифицировать пользователя и получить JWT токен',
    'docs.endpoints.me': 'Получить информацию о текущем аутентифицированном пользователе',
    'docs.endpoints.profile': 'Обновить информацию профиля пользователя',
    'docs.endpoints.change_password': 'Изменить пароль пользователя',
    'docs.endpoints.logout': 'Выйти из системы (деактивирует сессию администратора, если это администратор)',
    'docs.endpoints.get_qr_codes': 'Получить все QR коды для аутентифицированного пользователя',
    'docs.endpoints.create_qr_code': 'Создать новый QR код с опциями стилизации',
    'docs.endpoints.update_qr_code': 'Обновить все поля существующего QR кода',
    'docs.endpoints.patch_qr_code': 'Частично обновить определенные поля QR кода',
    'docs.endpoints.delete_qr_code': 'Удалить QR код (пользователь должен быть владельцем)',
    'docs.endpoints.qr_redirect': 'Публичный эндпоинт для сканирования QR кода (перенаправляет на назначение)',
    'docs.endpoints.dashboard': 'Получить обзорную статистику для аутентифицированного пользователя',
    'docs.endpoints.charts': 'Получить данные графиков для временных периодов (7д, 30д, 90д)',
    'docs.endpoints.qr_analytics': 'Получить подробную аналитику для конкретного QR кода',
    'docs.endpoints.scans': 'Получить пагинированный список последних сканирований с фильтрацией',
    'docs.endpoints.use_key': 'Использовать ключ активации для увеличения квоты QR кодов',
    'docs.endpoints.get_notifications': 'Получить все уведомления для аутентифицированного пользователя',
    'docs.endpoints.read_notification': 'Отметить конкретное уведомление как прочитанное',
    'docs.endpoints.read_all_notifications': 'Отметить все уведомления как прочитанные',
    'docs.endpoints.admin_users': 'Получить список всех пользователей в системе',
    'docs.endpoints.admin_update_user': 'Обновить информацию пользователя, роль или квоту',
    'docs.endpoints.admin_delete_user': 'Удалить аккаунт пользователя (нельзя удалить собственный аккаунт)',
    'docs.endpoints.admin_reset_password': 'Сбросить пароль пользователя и отправить уведомление',
    'docs.endpoints.admin_get_keys': 'Получить все ключи активации',
    'docs.endpoints.admin_create_key': 'Создать новый ключ активации',
    'docs.endpoints.admin_create_notification': 'Создать уведомление для пользователей',
    'docs.endpoints.admin_delete_notification': 'Удалить уведомление',
    'docs.endpoints.admin_stats': 'Получить общую статистику системы',
    'docs.endpoints.admin_activity_logs': 'Получить журналы активности администраторов для мониторинга безопасности',
    'docs.endpoints.admin_sessions': 'Получить активные сессии администраторов',
    'docs.endpoints.admin_admin_stats': 'Получить статистику сессий и активности администраторов',
    'docs.navigation.title': 'Навигация',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<string>(() => {
    return localStorage.getItem('language') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};