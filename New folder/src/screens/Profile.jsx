import React from 'react';
import styles from './Profile.module.css';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import SideBar from '../components/SideBar';

function Profile() {
  const { user } = useSelector((state) => state.userAuth);
  const navigate = useNavigate();
  const firstName = user?.firstName || '';
  const lastName = user?.lastName || '';
  const fullName = `${firstName} ${lastName}`.trim() || 'Zentrix customer';
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || 'Z';

  const menuData = [
    { icon: 'manage_accounts', title: 'Account settings', description: 'Manage your account preferences and security', url: 'settings' },
    { icon: 'account_balance_wallet', title: 'Payment methods', description: 'Review your available payment options', url: 'deposit' },
    { icon: 'notifications', title: 'Notifications', description: 'View updates and account activity alerts', url: 'notifications' },
    { icon: 'verified_user', title: 'Privacy & security', description: 'Review privacy information and policies', url: 'privacy' },
    { icon: 'support_agent', title: 'Contact support', description: 'Get help from the Zentrix support team', url: 'contact' },
  ];

  return (
    <div className={styles.screenContainer}>
      <SideBar active="Profile" />
      <div className={styles.maindashboard}>
        <Header home={false} title="Your profile" />
        <main className={styles.mainscreen}>
          <div className={styles.pageIntro}>
            <span>ACCOUNT</span>
            <h1>Profile & preferences</h1>
            <p>Manage your personal information and the services connected to your Zentrix account.</p>
          </div>

          <section className={styles.profileHero} aria-label="Profile summary">
            <div className={styles.heroGlow} aria-hidden="true" />
            <div className={styles.avatar}>
              {user?.profilePhotoUrl ? <img src={user.profilePhotoUrl} alt={`${fullName} profile`} /> : <span>{initials}</span>}
            </div>
            <div className={styles.heroCopy}>
              <span className={styles.memberLabel}>PERSONAL BANKING</span>
              <h2>{fullName}</h2>
              <p>{user?.email || 'Your email address has not been added'}</p>
            </div>
            <div className={styles.accountStatus}><span /> Account profile</div>
          </section>

          <div className={styles.contentGrid}>
            <section className={styles.infoCard}>
              <div className={styles.cardHeading}>
                <div><span>YOUR DETAILS</span><h2>Personal information</h2></div>
                <span className={`material-icons ${styles.headingIcon}`} aria-hidden="true">person_outline</span>
              </div>
              <div className={styles.detailsGrid}>
                <div className={styles.detailItem}><span>First name</span><strong>{firstName || 'Not provided'}</strong></div>
                <div className={styles.detailItem}><span>Last name</span><strong>{lastName || 'Not provided'}</strong></div>
                <div className={styles.detailItem}><span>Email address</span><strong>{user?.email || 'Not provided'}</strong></div>
                <div className={styles.detailItem}><span>Phone number</span><strong>{user?.phoneNumber || user?.phone || 'Not provided'}</strong></div>
              </div>
              <button className={styles.primaryAction} type="button" onClick={() => navigate('/settings')}>
                Manage account <span className="material-icons" aria-hidden="true">arrow_forward</span>
              </button>
            </section>

            <section className={styles.linksCard}>
              <div className={styles.cardHeading}>
                <div><span>ACCOUNT SERVICES</span><h2>Quick access</h2></div>
                <span className={`material-icons ${styles.headingIcon}`} aria-hidden="true">grid_view</span>
              </div>
              <div className={styles.serviceList}>
                {menuData.map((item) => (
                  <button className={styles.serviceItem} type="button" key={item.url} onClick={() => navigate(`/${item.url}`)}>
                    <span className={styles.serviceIcon}><span className="material-icons" aria-hidden="true">{item.icon}</span></span>
                    <span className={styles.serviceCopy}><strong>{item.title}</strong><small>{item.description}</small></span>
                    <span className={`material-icons ${styles.serviceArrow}`} aria-hidden="true">chevron_right</span>
                  </button>
                ))}
              </div>
            </section>
          </div>
          <p className={styles.securityNote}><span className="material-icons" aria-hidden="true">lock</span> Your personal information is handled securely by Zentrix.</p>
        </main>
      </div>
    </div>
  );
}

export default Profile;
