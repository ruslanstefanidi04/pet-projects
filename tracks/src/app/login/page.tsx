import { Suspense } from "react";
import { LoginForm } from "@/widgets/auth/login-form";

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-4 py-12">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">Tracks</p>
      <h1 className="mt-2 font-display text-4xl leading-none">Вход</h1>
      <p className="mt-3 text-sm text-muted">Логин и пароль выдаёт админ.</p>
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
