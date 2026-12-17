import Image from "next/image";
import LoginForm from "@/components/LoginForm";

export const metadata = { title: "Sign in — Lingo" };

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-[480px] flex-col pt-[max(env(safe-area-inset-top),28px)]">
      <Image
        src="/images/lingo-logo.webp"
        alt="Lingo"
        width={80}
        height={35}
        priority
        className="h-8 w-auto self-start"
      />
      <div className="pt-10 pb-6">
        <LoginForm />
      </div>
    </div>
  );
}
