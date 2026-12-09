import React, { useState, useEffect } from 'react';
import styles from './Dashboard.module.css';
import '../zentrix-dashboard-premium.css';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Tab from '../components/Tab';
import Header from '../components/Header';
import SideBar from '../components/SideBar';
import PaymentModal from '../components/Modal/PaymentModal';
import { fetchDeposits, fetchAccounts } from '../store/action/userAppStorage';
import Modal from '../components/Modal/Modal';
import Loader from '../components/loader';
import IdentityDocuments from '../components/IdentityDocuments';
import 'react-credit-cards-2/dist/es/styles-compiled.css';

function Dashboard() {
  const [isError, setIsError] = useState(false);
  const [isUrl, setIsUrl] = useState(false);
  const { user, cards, loans, histories } = useSelector((state) => state.userAuth);
  const navigate = useNavigate();
  const [isWelcome, setIsWelcome] = useState(true);
  const [isShow, setIsShow] = useState(true);
  const [isPay, setIsPay] = useState(false);
  const [isDeposits, setIsDeposits] = useState([]);
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isErrorInfo, setIsErrorInfo] = useState('');
  const [isAccount, setIsAccount] = useState([]);
  const [isReverse, setIsReverse] = useState(false);
  const [copiedCardId, setCopiedCardId] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    fetchDeposit();
    fetchAccount();
    // Preserve the existing initial data-fetch behaviour.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchDeposit = async () => {
    setIsLoading(true);
    try {
      const res = await dispatch(fetchDeposits());
      if (!res.bool) return;
      setIsDeposits(res.message.sort((a, b) => new Date(b.date) - new Date(a.date)));
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAccount = async () => {
    setIsLoading(true);
    try {
      const res = await dispatch(fetchAccounts());
      if (res.bool) setIsAccount(res.message);
    } finally {
      setIsLoading(false);
    }
  };

  const navigateHandler = (data) => navigate(`/${data}`);
  const clickHandler = () => {
    setIsErrorInfo('Contact customer care support to continue');
    setIsError(true);
  };
  const menuHandler = (e) => navigate(`/${e}`);
  const payHandler = () => setIsPay(true);
  const changeHandler = () => setIsShow((previous) => !previous);
  const reverseHandler = () => {
    if (!isReverse) {
      setIsDeposits((current) => [...current].reverse());
      setIsReverse(true);
    }
  };
  const rereverseHandler = () => {
    if (isReverse) {
      setIsDeposits((current) => [...current].reverse());
      setIsReverse(false);
    }
  };
  const closeWelcomeModal = () => setIsWelcome(false);
  const togglePayModal = () => setIsPay(false);
  const closeModal = () => { setIsError(false); setIsErrorInfo(''); };

  const day = () => {
    const hour = new Date().getHours();
    if (hour >= 4 && hour <= 11) return 'MORNING';
    if (hour >= 12 && hour <= 16) return 'AFTERNOON';
    if (hour >= 17 && hour <= 20) return 'EVENING';
    return 'NIGHT';
  };
  const colorFun = (data) => ['Transfer', 'Debit', 'withdraw'].includes(data) ? 'red' : 'green';
  const newCardHandler = () => navigate('/new-card-form');
  const copyCardNumberHandler = async (cardData) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable in this browser.');
      await navigator.clipboard.writeText(String(cardData.cardNumber || ''));
      setCopiedCardId(cardData._id);
    } catch (error) {
      setIsErrorInfo(error?.message || 'Unable to copy this card number.');
      setIsError(true);
    }
  };

  const totalBalance = isAccount.reduce((total, account) => total + (Number(account.Balance) || 0), 0);
  const formatMoney = (value) => Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(value) || 0);
  const initials = `${user?.firstName?.[0] || 'Z'}${user?.lastName?.[0] || ''}`.toUpperCase();

  return (
    <>
      {isLoading && <Loader />}
      {isError && <Modal closeModal={closeModal} content={isErrorInfo} />}
      {isPay && <PaymentModal closeFun={togglePayModal} />}

      <div className={`${styles.screenContainer} zxp-shell`}>
        <SideBar active="home" />
        <div className={`${styles.maindashboard} zxp-main`}>
          <Header home title="Overview" />
          <main className={`${styles.mainscreen} zxp-content`}>
            <section className="zxp-welcome-row">
              <div>
                <span className="zxp-eyebrow">YOUR FINANCIAL OVERVIEW</span>
                <h1>Good {day().toLowerCase()}, {user?.firstName || 'there'}.</h1>
                <p>Here’s what’s happening across your Zentrix accounts today.</p>
              </div>
              <div className="zxp-user-chip">
                {user?.profilePhotoUrl ? <img src={user.profilePhotoUrl} alt="Your profile" /> : <span>{initials}</span>}
                <div><strong>{user?.firstName || 'Account'} {user?.lastName || ''}</strong><small>Personal account</small></div>
              </div>
            </section>

            {(!user?.passportUrl || !user?.profilePhotoUrl) && (
              <section className="zxp-identity-section" aria-label="Identity verification">
                <IdentityDocuments />
              </section>
            )}

            <section className="zxp-overview-grid">
              <article className="zxp-balance-panel">
                <div className="zxp-balance-top"><span>Total across your accounts</span><span className="zxp-secure-label"><i /> SECURE ACCOUNT</span></div>
                <div className="zxp-total-balance"><span>$</span>{formatMoney(totalBalance)}</div>
                <p>Combined available balance</p>
                <div className="zxp-balance-footer">
                  <button type="button" onClick={() => navigateHandler('deposit')}><span className="material-icons">south_west</span> Add money</button>
                  <button type="button" onClick={() => navigateHandler('transfer')}><span className="material-icons">north_east</span> Transfer</button>
                  <button type="button" onClick={() => navigateHandler('transaction-history')}><span className="material-icons">receipt_long</span> Activity</button>
                </div>
                <div className="zxp-panel-orb" aria-hidden="true" />
              </article>
              <article className="zxp-account-summary">
                <div className="zxp-section-title"><div><span>ACCOUNTS</span><h2>Your accounts</h2></div><span className="zxp-count">{isAccount.length} active</span></div>
                {isAccount.length ? isAccount.map((account) => (
                  <div className="zxp-account-row" key={account._id || account.accountNumber}>
                    <span className="zxp-account-icon material-icons">account_balance</span>
                    <div className="zxp-account-copy"><strong>{account.accountType || 'Bank'} account</strong><small>•••• {String(account.accountNumber || '').slice(-4)}</small></div>
                    <strong className="zxp-account-amount">${formatMoney(account.Balance)}</strong>
                  </div>
                )) : <div className="zxp-empty-account"><span className="material-icons">account_balance_wallet</span><strong>No accounts to display</strong><small>Your account information will appear here.</small></div>}
                <button className="zxp-text-action" type="button" onClick={clickHandler}>Request another account <span>↗</span></button>
              </article>
            </section>

            <section className="zxp-stat-grid" aria-label="Account activity summary">
              <button type="button" className="zxp-stat-card" onClick={() => menuHandler('transaction-history')}><span className="zxp-stat-icon blue"><span className="material-icons">receipt_long</span></span><span className="zxp-stat-label">Transactions</span><strong>{histories?.length || 0}</strong><small>View transaction history <b>↗</b></small></button>
              <button type="button" className="zxp-stat-card" onClick={() => menuHandler('card')}><span className="zxp-stat-icon violet"><span className="material-icons">credit_card</span></span><span className="zxp-stat-label">Active cards</span><strong>{cards?.length || 0}</strong><small>Manage your cards <b>↗</b></small></button>
              <button type="button" className="zxp-stat-card" onClick={() => menuHandler('loan')}><span className="zxp-stat-icon amber"><span className="material-icons">account_balance</span></span><span className="zxp-stat-label">Loans</span><strong>{loans?.length || 0}</strong><small>View loan details <b>↗</b></small></button>
            </section>

            <section className="zxp-lower-grid">
              <article className="zxp-surface zxp-activity-panel">
                <div className="zxp-section-title zxp-activity-heading"><div><span>ACCOUNT ACTIVITY</span><h2>Recent transactions</h2></div><div className="zxp-activity-tools"><button type="button" aria-label="Oldest first" onClick={rereverseHandler} className={!isReverse ? 'selected' : ''}><span className="material-icons">south</span></button><button type="button" aria-label="Newest first" onClick={reverseHandler} className={isReverse ? 'selected' : ''}><span className="material-icons">north</span></button><button type="button" onClick={() => navigateHandler('transaction-history')}>View all <span>↗</span></button></div></div>
                {isDeposits.length ? <div className="zxp-table-wrap"><table className="zxp-transactions"><thead><tr><th>Transaction</th><th>Date</th><th>Category</th><th>Status</th><th className="numeric">Amount</th></tr></thead><tbody>{isDeposits.map((item) => {
                  const incoming = !['Transfer', 'Debit', 'withdraw'].includes(item.transactionType);
                  return <tr key={item._id || `${item.date}-${item.amount}-${item.reason}`}><td><div className="zxp-transaction-name"><span className={`material-icons ${incoming ? 'incoming' : 'outgoing'}`}>{incoming ? 'south_west' : 'north_east'}</span><div><strong>{item.reason || 'Account transaction'}</strong><small>{item.transactionType || 'Transaction'}</small></div></div></td><td>{item.date ? item.date.substring(0, 10) : '—'}</td><td>{item.transactionType || '—'}</td><td><span className={`zxp-status ${item.status === 'active' ? 'complete' : 'pending'}`}>{item.status === 'active' ? 'Complete' : 'Pending'}</span></td><td className={`numeric zxp-amount ${incoming ? 'positive' : 'negative'}`}>{incoming ? '+' : '−'}${formatMoney(item.amount)}</td></tr>;
                })}</tbody></table></div> : <div className="zxp-empty-activity"><span className="material-icons">receipt_long</span><strong>No recent transactions</strong><p>When you make a payment or receive money, it will appear here.</p></div>}
              </article>

              <div className="zxp-side-stack">
                <article className="zxp-surface zxp-card-panel">
                  <div className="zxp-section-title"><div><span>PAYMENT METHODS</span><h2>Your cards</h2></div><button type="button" className="zxp-icon-action" onClick={newCardHandler} aria-label="Add a card"><span className="material-icons">add</span></button></div>
                  {cards?.length ? cards.map((card) => <div className="zxp-card-item" key={card._id}><div className="zxp-physical-card"><div className="zxp-physical-card-top"><b>ZENTRIX</b><span>•••</span></div><span className="zxp-chip" /><strong>•••• &nbsp;•••• &nbsp;•••• &nbsp;{String(card.cardNumber || '').slice(-4)}</strong><div className="zxp-physical-card-bottom"><span>{user?.firstName || ''} {user?.lastName || ''}</span><b>VISA</b></div></div><div className="zxp-card-meta"><span>Card balance</span><strong>${formatMoney(card.Balance)}</strong></div><div className="zxp-card-actions"><button type="button" onClick={() => navigate(`/card-details/${card._id}`)}>Show details</button><button type="button" onClick={() => copyCardNumberHandler(card)}>{copiedCardId === card._id ? 'Copied' : 'Copy number'}</button></div></div>) : <div className="zxp-empty-card"><span className="material-icons">credit_card</span><strong>No cards yet</strong><small>Your Zentrix cards will appear here.</small><button type="button" onClick={newCardHandler}>Explore cards</button></div>}
                </article>

                <article className="zxp-surface zxp-profile-panel"><div className="zxp-section-title"><div><span>YOUR PROFILE</span><h2>Account details</h2></div><button type="button" className="zxp-text-action" onClick={() => navigateHandler('profile')}>Edit ↗</button></div><div className="zxp-profile-person">{user?.passportUrl ? <img src={user.passportUrl} alt="Identity document" /> : <span className="material-icons">person</span>}<div><strong>{user?.firstName || '—'} {user?.lastName || ''}</strong><small>{user?.email || 'Personal account'}</small></div></div><div className="zxp-profile-line"><span>Country</span><strong>{user?.country || '—'}</strong></div><div className="zxp-profile-line"><span>Account status</span><strong className="zxp-profile-status">{user?.accountVerified === false ? 'Inactive' : 'Active'}</strong></div></article>
              </div>
            </section>
          </main>
        </div>
      </div>
      <Tab />
    </>
  );
}

export default Dashboard;
