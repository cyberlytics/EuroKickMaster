import React from "react";
import LoginButtonWrapper from "./LoginButtonWrapper";
import styles from "./login.module.css";

const LoginPage = () => {
  return (
    <div className={styles.loginPage}>
      <div className={styles.container}>
        <h1 className={styles.title}>Login</h1>
        <form className={styles.loginForm}>
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="username">Username:</label>
            <input className={styles.input} type="text" id="username" name="username" />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="password">Password:</label>
            <input className={styles.input} type="password" id="password" name="password" />
          </div>
          <LoginButtonWrapper />
        </form>
      </div>
    </div>
  );
};

export default LoginPage;