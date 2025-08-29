import { LoginForm } from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <div className="w-full max-w-md p-8 space-y-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Sign In</h1>
          <p className="text-gray-500 mt-2">Just sign in if you have an account in here. Enjoy our Website</p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}