import React from "react";
import styles from "./NotFound.module.css";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.text}>Page Not Found</p>
      <Link className={styles.button} to="/">
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
