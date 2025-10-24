import { RegisterForm } from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100 px-4 py-12 dark:from-zinc-900 dark:to-zinc-800 sm:px-6 lg:px-8">
      <RegisterForm />
    </div>
  );
}

