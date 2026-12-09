import React, { useEffect, useState } from 'react';
import styles from './Notifications.module.css';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import SideBar from '../components/SideBar';
import { fetchAllNotifications, deleteNotification } from '../store/action/userAppStorage';
import Loader from '../components/Modal/LoadingModal';
import Modal from '../components/Modal/Modal';

function Notification() {
  const [isError, setIsError] = useState(false);
  const [isErrorInfo, setIsErrorInfo] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [notifications, setIsNotifications] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => { fetchNotifications(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const fetchNotifications = async () => {
    setIsLoading(true);
    try {
      const res = await dispatch(fetchAllNotifications());
      if (!res.bool) {
        setIsError(true);
        setIsErrorInfo(res.message);
        return;
      }
      setIsNotifications(Array.isArray(res.message) ? res.message : []);
    } catch (error) {
      setIsError(true);
      setIsErrorInfo(error?.message || 'Unable to load notifications. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteHandler = async (notification) => {
    setIsLoading(true);
    try {
      const res = await dispatch(deleteNotification(notification));
      if (!res.bool) {
        setIsError(true);
        setIsErrorInfo(res.message);
        return;
      }
      setIsNotifications(Array.isArray(res.message) ? res.message : []);
    } catch (error) {
      setIsError(true);
      setIsErrorInfo(error?.message || 'Unable to delete this notification. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const closeModal = () => setIsError(false);

  return (
    <>
      {isLoading && <Loader />}
      {isError && <Modal content={isErrorInfo} closeModal={closeModal} />}
      <div className={styles.screenContainer}>
        <SideBar />
        <div className={styles.maindashboard}>
          <Header home={false} title="Notifications" />
          <main className={styles.mainscreen}>
            <div className={styles.pageIntro}>
              <span>YOUR ACCOUNT</span>
              <h1>Notifications</h1>
              <p>Important updates and messages about your Zentrix account.</p>
            </div>

            {notifications.length > 0 ? (
              <section className={styles.notificationList} aria-label="Your notifications">
                {notifications.map((data, index) => (
                  <article className={styles.notificationCard} key={data._id || data.id || `${data.date || 'notice'}-${index}`}>
                    <span className={styles.notificationIcon}><span className="material-icons" aria-hidden="true">notifications</span></span>
                    <div className={styles.infoContainer}>
                      <p className={styles.info}><strong>{data.name || 'Zentrix update'}</strong>{data.text}</p>
                      <div className={styles.dateContainer}><span className="material-icons" aria-hidden="true">schedule</span><time>{data.date || 'Recently'}</time></div>
                    </div>
                    <button className={styles.deleteButton} type="button" onClick={() => deleteHandler(data)} aria-label="Delete notification" title="Delete notification">
                      <span className="material-icons" aria-hidden="true">delete_outline</span>
                    </button>
                  </article>
                ))}
              </section>
            ) : (
              <section className={styles.emptyState} aria-live="polite">
                <div className={styles.emptyIcon}><span className="material-icons" aria-hidden="true">notifications_none</span></div>
                <span className={styles.emptyEyebrow}>ALL CAUGHT UP</span>
                <h2>You’re all up to date</h2>
                <p>There are no notifications to show right now. When there’s an important account update, you’ll find it here.</p>
                <button type="button" className={styles.refreshButton} onClick={fetchNotifications}>
                  <span className="material-icons" aria-hidden="true">refresh</span> Refresh notifications
                </button>
                <button type="button" className={styles.homeLink} onClick={() => navigate('/dashboard')}>Return to overview</button>
              </section>
            )}
          </main>
        </div>
      </div>
    </>
  );
}

export default Notification;
