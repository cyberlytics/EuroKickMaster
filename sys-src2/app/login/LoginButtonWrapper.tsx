"use client";

import DefaultButton from "../components/DefaultButton";
import { useRouter } from "next/navigation";

const LoginButtonWrapper = () => {
  const router = useRouter();

  return (
    <DefaultButton
      text="Login"
      contained={true}
      onClick={() => router.push("/kotree")}
    />
  );
};

export default LoginButtonWrapper;
