import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export const metadata = { title: "Sign in — Lingo" };

export default function LoginPage() {
  // The form reads ?mode=sign-up from the address, so it renders on the client.
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
