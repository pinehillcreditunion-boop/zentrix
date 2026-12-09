
import React from "react";
import styles from "./loader.module.css";

const Loader = () => {
    return (
        <div className={styles.modal_screen}>
            <div className={styles.loader} role="status" aria-label="Loading" />
        </div>
    );
};

export default Loader;



