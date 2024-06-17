import React from "react";
import { SignIn } from '@clerk/nextjs';

const LoginPage = () => {
  return (
    <div>
      <div>
        <SignIn routing="hash" />
      </div>
    </div>
  );
};

export default LoginPage;
