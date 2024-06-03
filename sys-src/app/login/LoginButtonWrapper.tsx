"use client";

import React from "react";
import DefaultButton from "../components/DefaultButton";
import { useRouter } from "next/navigation";

const LoginButtonWrapper = () => {
  const router = useRouter();

  const handleLogin = () => {
    router.push("/kotree");
  };

  return (
    <DefaultButton
      text="Login"
      contained={true}
      onClick={handleLogin}
    />
  );
};

export default LoginButtonWrapper;