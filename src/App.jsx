import { useEffect, useState } from 'react';
import './App.css';

import DigitalAssets from './components/DigitalAssets';
import Vulnerabilities from './components/Vulnerabilities';
import SecurityIncidents from './components/SecurityIncidents';
import RiskAssessments from './components/RiskAssessments';
import RemediationActions from './components/RemediationActions';
import SecurityCharts from './components/SecurityCharts';
import ExportCenter from './components/ExportCenter';

function getStoredItems(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

const translations = {
  en: {
    dashboard: 'Dashboard',
    assets: 'Digital Assets',
    vulnerabilities: 'Vulnerabilities',
    incidents: 'Security Incidents',
    risks: 'Risk Assessments',
    actions: 'Remediation Actions',
    exportCenter: 'Export Center',
    logout: 'Logout',
    totalAssets: 'Total Assets',
    openVulnerabilities: 'Open Vulnerabilities',
    activeIncidents: 'Active Incidents',
    criticalRisks: 'Critical Risks',
    pendingActions: 'Pending Actions',
    securityScore: 'Security Health Score',
    language: 'Language',
    mainMenu: 'MAIN MENU',
    welcome: 'Welcome to',
    loginSubtitle: "Sign in to manage your organization's security.",
    email: 'Email Address',
    emailPlaceholder: 'Enter your email',
    password: 'Password',
    passwordPlaceholder: 'Enter your password',
    signIn: 'Sign In',
    invalidLogin: 'Invalid email or password.',
    securityPlatform: 'Security Platform',
    dashboardSubtitle: 'Welcome to your cybersecurity overview.',
    admin: 'Admin',
    user: 'User'
  },

  fr: {
    dashboard: 'Tableau de bord',
    assets: 'Actifs numériques',
    vulnerabilities: 'Vulnérabilités',
    incidents: 'Incidents de sécurité',
    risks: 'Évaluations des risques',
    actions: 'Actions correctives',
    exportCenter: 'Centre d’exportation',
    logout: 'Déconnexion',
    totalAssets: 'Total des actifs',
    openVulnerabilities: 'Vulnérabilités ouvertes',
    activeIncidents: 'Incidents actifs',
    criticalRisks: 'Risques critiques',
    pendingActions: 'Actions en attente',
    securityScore: 'Score de sécurité',
    language: 'Langue',
    mainMenu: 'MENU PRINCIPAL',
    welcome: 'Bienvenue sur',
    loginSubtitle: 'Connectez-vous pour gérer la sécurité de votre organisation.',
    email: 'Adresse e-mail',
    emailPlaceholder: 'Saisissez votre adresse e-mail',
    password: 'Mot de passe',
    passwordPlaceholder: 'Saisissez votre mot de passe',
    signIn: 'Se connecter',
    invalidLogin: 'Adresse e-mail ou mot de passe incorrect.',
    securityPlatform: 'Plateforme de sécurité',
    dashboardSubtitle: 'Bienvenue dans votre tableau de bord de cybersécurité.',
    admin: 'Administrateur',
    user: 'Utilisateur'
  },

  ar: {
    dashboard: 'لوحة التحكم',
    assets: 'الأصول الرقمية',
    vulnerabilities: 'الثغرات الأمنية',
    incidents: 'الحوادث الأمنية',
    risks: 'تقييم المخاطر',
    actions: 'إجراءات المعالجة',
    exportCenter: 'مركز تصدير البيانات',
    logout: 'تسجيل الخروج',
    totalAssets: 'إجمالي الأصول',
    openVulnerabilities: 'الثغرات المفتوحة',
    activeIncidents: 'الحوادث النشطة',
    criticalRisks: 'المخاطر الحرجة',
    pendingActions: 'الإجراءات المعلقة',
    securityScore: 'مؤشر الأمن السيبراني',
    language: 'اللغة',
    mainMenu: 'القائمة الرئيسية',
    welcome: 'مرحباً بك في',
    loginSubtitle: 'سجّل الدخول لإدارة أمن مؤسستك.',
    email: 'البريد الإلكتروني',
    emailPlaceholder: 'أدخل بريدك الإلكتروني',
    password: 'كلمة المرور',
    passwordPlaceholder: 'أدخل كلمة المرور',
    signIn: 'تسجيل الدخول',
    invalidLogin: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
    securityPlatform: 'منصة الأمن السيبراني',
    dashboardSubtitle: 'مرحباً بك في لوحة معلومات الأمن السيبراني.',
    admin: 'المسؤول',
    user: 'المستخدم'
  },

  es: {
    dashboard: 'Panel de control',
    assets: 'Activos digitales',
    vulnerabilities: 'Vulnerabilidades',
    incidents: 'Incidentes de seguridad',
    risks: 'Evaluaciones de riesgos',
    actions: 'Acciones correctivas',
    exportCenter: 'Centro de exportación',
    logout: 'Cerrar sesión',
    totalAssets: 'Total de activos',
    openVulnerabilities: 'Vulnerabilidades abiertas',
    activeIncidents: 'Incidentes activos',
    criticalRisks: 'Riesgos críticos',
    pendingActions: 'Acciones pendientes',
    securityScore: 'Puntuación de seguridad',
    language: 'Idioma',
    mainMenu: 'MENÚ PRINCIPAL',
    welcome: 'Bienvenido a',
    loginSubtitle: 'Inicia sesión para gestionar la seguridad de tu organización.',
    email: 'Correo electrónico',
    emailPlaceholder: 'Introduce tu correo electrónico',
    password: 'Contraseña',
    passwordPlaceholder: 'Introduce tu contraseña',
    signIn: 'Iniciar sesión',
    invalidLogin: 'Correo electrónico o contraseña incorrectos.',
    securityPlatform: 'Plataforma de ciberseguridad',
    dashboardSubtitle: 'Bienvenido a tu panel de ciberseguridad.',
    admin: 'Administrador',
    user: 'Usuario'
  }
};

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [currentUser, setCurrentUser] = useState(() => {
    return localStorage.getItem('cyvora_current_user') || null;
  });

  const [activePage, setActivePage] = useState('Dashboard');

  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('cyvora_language');
    return translations[savedLanguage] ? savedLanguage : 'fr';
  });

  const t = translations[language] || translations.fr;

  const [stats, setStats] = useState({
    assets: 0,
    vulnerabilities: 0,
    incidents: 0,
    criticalRisks: 0,
    pendingActions: 0,
    healthScore: 100
  });

  const menuItems = [
    { key: 'Dashboard', label: t.dashboard },
    { key: 'Digital Assets', label: t.assets },
    { key: 'Vulnerabilities', label: t.vulnerabilities },
    { key: 'Security Incidents', label: t.incidents },
    { key: 'Risk Assessments', label: t.risks },
    { key: 'Remediation Actions', label: t.actions },
    { key: 'Export Center', label: t.exportCenter }
  ];

  // Save selected language.
  useEffect(() => {
    localStorage.setItem('cyvora_language', language);
  }, [language]);

  // Refresh dashboard statistics when the dashboard is opened.
  useEffect(() => {
    if (!currentUser || activePage !== 'Dashboard') return;

    const assets = getStoredItems('cyvora_assets');
    const vulnerabilities = getStoredItems('cyvora_vulnerabilities');
    const incidents = getStoredItems('cyvora_incidents');
    const risks = getStoredItems('cyvora_risks');
    const actions = getStoredItems('cyvora_actions');

    const openVulnerabilities = vulnerabilities.filter(item => {
      const status = String(item.status || '').toLowerCase();

      return ![
        'resolved',
        'closed',
        'mitigated',
        'fixed'
      ].includes(status);
    }).length;

    const activeIncidents = incidents.filter(item => {
      const status = String(item.status || '').toLowerCase();

      return !['resolved', 'closed'].includes(status);
    }).length;

    const criticalRisks = risks.filter(risk => {
      const score =
        Number(risk.likelihood) * Number(risk.impact);

      return Number.isFinite(score) && score >= 16;
    }).length;

    const pendingActions = actions.filter(
      action => action.status === 'Pending'
    ).length;

    const calculatedHealthScore = Math.max(
      0,
      Math.min(
        100,
        100 -
          openVulnerabilities * 2 -
          activeIncidents * 4 -
          criticalRisks * 5 -
          pendingActions
      )
    );

    setStats({
      assets: assets.length,
      vulnerabilities: openVulnerabilities,
      incidents: activeIncidents,
      criticalRisks,
      pendingActions,
      healthScore: calculatedHealthScore
    });
  }, [activePage, currentUser]);

  function handleLogin(event) {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (
      normalizedEmail === 'admin@app.com' &&
      password === 'admin123'
    ) {
      localStorage.setItem('cyvora_current_user', 'Admin');
      setCurrentUser('Admin');
      setActivePage('Dashboard');
    } else if (
      normalizedEmail === 'user@app.com' &&
      password === 'user123'
    ) {
      localStorage.setItem('cyvora_current_user', 'User');
      setCurrentUser('User');
      setActivePage('Dashboard');
    } else {
      alert(t.invalidLogin);
    }

    setPassword('');
  }

  function handleLogout() {
    localStorage.removeItem('cyvora_current_user');

    setCurrentUser(null);
    setEmail('');
    setPassword('');
    setActivePage('Dashboard');
  }

  const displayedUser =
    currentUser === 'Admin' ? t.admin : t.user;

  const currentPageLabel =
    menuItems.find(item => item.key === activePage)?.label ||
    t.dashboard;

  if (!currentUser) {
    return (
      <div
        className="app"
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        <header className="header">
          <div className="logo">CYVORA</div>

          <div className="status">
            ● {t.securityPlatform}
          </div>

          <select
            value={language}
            onChange={event => setLanguage(event.target.value)}
            aria-label={t.language}
          >
            <option value="en">English</option>
            <option value="fr">Français</option>
            <option value="ar">العربية</option>
            <option value="es">Español</option>
          </select>
        </header>

        <main className="login-container">
          <div className="login-card">
            <h1>
              {t.welcome} <span>CYVORA</span>
            </h1>

            <p>{t.loginSubtitle}</p>

            <form onSubmit={handleLogin}>
              <label htmlFor="login-email">{t.email}</label>

              <input
                id="login-email"
                type="email"
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={event => setEmail(event.target.value)}
                autoComplete="username"
                required
              />

              <label htmlFor="login-password">{t.password}</label>

              <input
                id="login-password"
                type="password"
                placeholder={t.passwordPlaceholder}
                value={password}
                onChange={event => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />

              <button type="submit">
                {t.signIn}
              </button>
            </form>

            <div className="demo-accounts">
              <p>Admin: admin@app.com / admin123</p>
              <p>User: user@app.com / user123</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div
      className="dashboard-layout"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <aside className="sidebar">
        <div className="sidebar-logo">CYVORA</div>

        <p className="sidebar-label">
          {t.mainMenu}
        </p>

        <nav>
          {menuItems.map(item => (
            <button
              type="button"
              key={item.key}
              className={
                activePage === item.key
                  ? 'nav-item active'
                  : 'nav-item'
              }
              onClick={() => setActivePage(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="sidebar-logout"
          onClick={handleLogout}
        >
          {t.logout}
        </button>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h2>{currentPageLabel}</h2>

          <div>
            <select
              value={language}
              onChange={event => setLanguage(event.target.value)}
              aria-label={t.language}
            >
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="ar">العربية</option>
              <option value="es">Español</option>
            </select>

            <span> ● {displayedUser}</span>

            <button
              type="button"
              className="topbar-logout"
              onClick={handleLogout}
            >
              {t.logout}
            </button>
          </div>
        </header>

        {activePage === 'Dashboard' ? (
          <>
            <h1>{t.dashboard}</h1>

            <p className="dashboard-subtitle">
              {t.dashboardSubtitle}
            </p>

            <section className="kpi-grid">
              <div className="kpi-card">
                <h3>{t.totalAssets}</h3>
                <strong>{stats.assets}</strong>
              </div>

              <div className="kpi-card">
                <h3>{t.openVulnerabilities}</h3>
                <strong>{stats.vulnerabilities}</strong>
              </div>

              <div className="kpi-card">
                <h3>{t.activeIncidents}</h3>
                <strong>{stats.incidents}</strong>
              </div>

              <div className="kpi-card">
                <h3>{t.criticalRisks}</h3>
                <strong>{stats.criticalRisks}</strong>
              </div>

              <div className="kpi-card">
                <h3>{t.pendingActions}</h3>
                <strong>{stats.pendingActions}</strong>
              </div>

              <div className="kpi-card">
                <h3>{t.securityScore}</h3>
                <strong>{stats.healthScore}/100</strong>
              </div>
            </section>

            <SecurityCharts language={language} />
          </>
        ) : activePage === 'Digital Assets' ? (
          <DigitalAssets language={language} />
        ) : activePage === 'Vulnerabilities' ? (
          <Vulnerabilities language={language} />
        ) : activePage === 'Security Incidents' ? (
          <SecurityIncidents language={language} />
        ) : activePage === 'Risk Assessments' ? (
          <RiskAssessments language={language} />
        ) : activePage === 'Remediation Actions' ? (
          <RemediationActions language={language} />
        ) : activePage === 'Export Center' ? (
          <ExportCenter language={language} />
        ) : null}
      </main>
    </div>
  );
}

export default App;