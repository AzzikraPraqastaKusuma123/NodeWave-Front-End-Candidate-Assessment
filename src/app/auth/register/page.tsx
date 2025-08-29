// src/app/auth/register/page.tsx

import { RegisterForm } from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <div className="w-full max-w-2xl p-8 space-y-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Register</h1>
          <p className="text-gray-500 mt-2">Let's Sign up first for enter into Square Website. Uh She Up!</p>
        </div>
        <RegisterForm />
      </div>
    </main>
  );
}