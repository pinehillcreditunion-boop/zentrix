import React, { useState } from 'react';
import styles from './SideBar.module.css';
import { useLocation, useNavigate } from 'react-router-dom';

const navigation = [
  { label: 'Overview', path: '/dashboard', icon: 'space_dashboard', active: ['/', '/dashboard', '/home'] },
  { label: 'Profile', path: '/profile', icon: 'person', active: ['/profile', '/profilephoto'] },
  { label: 'Deposit', path: '/deposit', icon: 'account_balance_wallet', active: ['/deposit'] },
  { label: 'Bill payments', path: '/withdraw', icon: 'receipt_long', active: ['/withdraw', '/billpay'] },
  { label: 'Transfers', path: '/transfer', icon: 'swap_horiz', active: ['/transfer', '/send-account', '/send-card'] },
  { label: 'Cards', path: '/card', icon: 'credit_card', active: ['/card', '/card-form', '/new-card-form', '/card-details'] },
  { label: 'Loans', path: '/loan', icon: 'account_balance', active: ['/loan'] },
  { label: 'Beneficiaries', path: '/beneficiaries', icon: 'group', active: ['/beneficiaries', '/add-beneficiaries'] },
  { label: 'Transactions', path: '/transaction-history', icon: 'receipt', active: ['/transaction-history'] },
];

const mobileNavigation = [
  { label: 'Home', path: '/dashboard', icon: 'home', active: ['/dashboard', '/home'] },
  { label: 'Cards', path: '/card', icon: 'credit_card', active: ['/card', '/card-form', '/new-card-form', '/card-details'] },
  { label: 'Transfer', path: '/transfer', icon: 'swap_horiz', active: ['/transfer', '/send-account', '/send-card'] },
  { label: 'History', path: '/transaction-history', icon: 'receipt_long', active: ['/transaction-history'] },
  { label: 'More', path: null, icon: 'apps', active: ['/settings', '/profile', '/deposit', '/withdraw', '/billpay', '/loan', '/beneficiaries', '/add-beneficiaries', '/notifications', '/help', '/privacy'] },
];

function SideBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const currentPath = location.pathname.toLowerCase();

  const isActive = (paths) => paths.some((path) => (
    path === '/' ? currentPath === '/' : currentPath === path || currentPath.startsWith(`${path}/`)
  ));

  const goTo = (path) => { setMoreOpen(false); navigate(path); };
  const handleMobileNavigation = (item) => {
    if (item.label === 'More') { setMoreOpen((value) => !value); return; }
    goTo(item.path);
  };

  return (
    <>
      <aside className={`${styles.sideBar} ${collapsed ? styles.collapsed : ''}`} aria-label="Main navigation">
        <div className={styles.brandRow}>
          <button className={styles.brand} type="button" onClick={() => goTo('/dashboard')} aria-label="Zentrix home">
            <span className={styles.brandMark}>Z</span>
            {!collapsed && <span className={styles.brandText}>ZENTRIX<small>PERSONAL BANKING</small></span>}
          </button>
          <button
            className={styles.collapseButton}
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!collapsed}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <span className="material-icons">{collapsed ? 'chevron_right' : 'chevron_left'}</span>
          </button>
        </div>

        {!collapsed && <p className={styles.sectionLabel}>YOUR WORKSPACE</p>}
        <nav className={styles.sideBarMenu}>
          {navigation.map((item) => (
            <button
              className={`${styles.menu} ${isActive(item.active) ? styles.active : ''}`}
              key={item.path}
              type="button"
              onClick={() => goTo(item.path)}
              aria-current={isActive(item.active) ? 'page' : undefined}
              title={collapsed ? item.label : undefined}
            >
              <span className={`material-icons ${styles.menuIcon}`} aria-hidden="true">{item.icon}</span>
              {!collapsed && <span className={styles.menuLabel}>{item.label}</span>}
              {isActive(item.active) && <span className={styles.activeMarker} />}
            </button>
          ))}
        </nav>

        <div className={styles.sidebarBottom}>
          <button className={styles.menu} type="button" onClick={() => goTo('/help')} title={collapsed ? 'Help centre' : undefined}>
            <span className={`material-icons ${styles.menuIcon}`} aria-hidden="true">support_agent</span>
            {!collapsed && <span className={styles.menuLabel}>Help centre</span>}
          </button>
          <button className={`${styles.menu} ${isActive(['/settings']) ? styles.active : ''}`} type="button" onClick={() => goTo('/settings')} title={collapsed ? 'Settings' : undefined}>
            <span className={`material-icons ${styles.menuIcon}`} aria-hidden="true">settings</span>
            {!collapsed && <span className={styles.menuLabel}>Settings</span>}
          </button>
          {!collapsed && (
            <div className={styles.sidebarTrust}>
              <span className="material-icons" aria-hidden="true">verified_user</span>
              <div><strong>Your money, protected</strong><small>Secure banking workspace</small></div>
            </div>
          )}
        </div>
      </aside>

      <nav className={styles.mobileNav} aria-label="Mobile navigation">
        {mobileNavigation.map((item) => (
          <button
            type="button"
            className={`${styles.mobileNavItem} ${isActive(item.active) ? styles.mobileNavActive : ''}`}
            key={item.path || item.label}
            onClick={() => handleMobileNavigation(item)}
            aria-current={item.label !== 'More' && isActive(item.active) ? 'page' : undefined}
            aria-expanded={item.label === 'More' ? moreOpen : undefined}
            aria-controls={item.label === 'More' ? 'zentrix-mobile-more' : undefined}
          >
            <span className="material-icons" aria-hidden="true">{item.icon}</span>
            <small>{item.label}</small>
          </button>
        ))}
      </nav>
      {moreOpen && (
        <div className={styles.mobileMoreMenu} id="zentrix-mobile-more" role="menu">
          {[
            { label: 'Profile', path: '/profile', icon: 'person' },
            { label: 'Deposit', path: '/deposit', icon: 'account_balance_wallet' },
            { label: 'Bill payments', path: '/withdraw', icon: 'receipt_long' },
            { label: 'Loans', path: '/loan', icon: 'account_balance' },
            { label: 'Beneficiaries', path: '/beneficiaries', icon: 'group' },
            { label: 'Notifications', path: '/notifications', icon: 'notifications' },
            { label: 'Help centre', path: '/help', icon: 'support_agent' },
            { label: 'Settings', path: '/settings', icon: 'settings' },
          ].map((item) => (
            <button key={item.path} type="button" className={styles.mobileMoreItem} role="menuitem" onClick={() => goTo(item.path)}>
              <span className="material-icons" aria-hidden="true">{item.icon}</span>{item.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

export default SideBar;
