import React from "react";
import styles from "./login.module.css";
import { SignIn } from '@clerk/nextjs';

const LoginPage = () => {
  return (
    <div className={styles.loginPage}>
      <div className={styles.centered}>
        <SignIn routing="hash" />
      </div>
    </div>
  );
};

export default LoginPage;
