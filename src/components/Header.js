import React, { useState } from 'react';
import styles from './Header.module.css';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';




function Header({ home, title }) {
    let [isShowMenu, setIsShowMenu] = useState(false);
    let dispatch = useDispatch()


    let menuHandler = () => {
        setIsShowMenu(prev => !prev)
    }

    let navigate = useNavigate()

    let navigateBack = () => {
        navigate(-1)
    }


    let navigateHandler = (data) => {
        setIsShowMenu(false)
        navigate(`/${data}`)
    }


    let notificationHandler = () => {
        navigate('/notifications')
    }

    let signOutHandler = () => {
        localStorage.removeItem('user')
        localStorage.removeItem('user_token')
        localStorage.removeItem('user_expiry')
        dispatch({ type: 'LOGOUT_USER' })
        setIsShowMenu(false)
        navigate('/login', { replace: true })
    }

    return (<div className={styles.header}>
        <div className={styles.innerheader}>
            <div className={styles.innerheaderleft}>
                {!home ? <button type="button" className={styles.backButton} onClick={navigateBack} aria-label="Go back"><span className='material-icons'>arrow_back</span></button> : ''}
                <h2>{title}</h2>
            </div>

            <div className={styles.innerheaderright}>

                <div className={styles.innerheaderrightbutton}>
                <button type="button" className={styles.deposit} onClick={() => navigateHandler('deposit')}>
                        Deposit
                    </button>
            
                </div>
                {home ? <button type="button" className={styles.notification} onClick={notificationHandler} aria-label="Open notifications">
                    <span className='material-icons' aria-hidden="true">notifications</span>
                    <span className={styles.indicator} aria-hidden="true"></span>
                </button> : ""}
                
                {/*<div className={styles.headerImage}>
                    <img src={user.profilePhotoUrl} alt='' />
                </div>*/}
                {home ? <button type="button" className={styles.hamburger} onClick={menuHandler} aria-label="Toggle dashboard navigation" aria-expanded={isShowMenu}><span className="material-icons">{isShowMenu ? 'close' : 'menu'}</span></button> : ""}


            </div>
        </div>

        <ul className={`${styles.mobilemenu} ${isShowMenu ? styles.showmenu : ''}`}>
            <li className={styles.item} onClick={() => navigateHandler('dashboard')}>
                Home

            </li>
            <li className={styles.item} onClick={() => navigateHandler('profile')}>
                Profile

            </li>
            <li className={styles.item} onClick={() => navigateHandler('deposit')}>
                Deposit

            </li>
            <li className={styles.item} onClick={() => navigateHandler('withdraw')}>
                Bill Pay

            </li>
            <li className={styles.item} onClick={() => navigateHandler('transfer')}>
                Transfer

            </li>
            <li className={styles.item} onClick={() => navigateHandler('card')}>
                Card

            </li>
            <li className={styles.item} onClick={() => navigateHandler('loan')}>
                Loan

            </li>
            <li className={styles.item} onClick={() => navigateHandler('transaction-history')}>
                History
            </li>


            <li className={styles.item} onClick={() => navigateHandler('settings')}>
                Settings

            </li>

            <li className={`${styles.item} ${styles.signout}`} onClick={signOutHandler}>
                Sign out
            </li>




        </ul>



    </div>);

}


export default Header