import React from "react";
import { SignIn } from '@clerk/nextjs';

const LoginPage = () => {
  return (
    <div>
      <h1>Login</h1>
      <div>
        <SignIn routing="hash" />
      </div>
    </div>
  );
};

export default LoginPage;
