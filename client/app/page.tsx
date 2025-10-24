'use client';

import { useAuth } from '@/lib/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/chat');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-900">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
          <p className="text-zinc-600 dark:text-zinc-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100 px-4 dark:from-zinc-900 dark:to-zinc-800">
      <div className="max-w-2xl text-center">
        <h1 className="mb-6 text-6xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Welcome to <span className="text-blue-600">WebChat</span>
        </h1>
        <p className="mb-12 text-xl text-zinc-600 dark:text-zinc-400">
          Connect with friends and colleagues in real-time. Start chatting now!
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/login"
            className="rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white shadow-lg transition-all hover:bg-blue-500 hover:shadow-xl"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="rounded-lg border-2 border-blue-600 bg-transparent px-8 py-3 text-lg font-semibold text-blue-600 transition-all hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-zinc-800"
          >
            Create Account
          </Link>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="rounded-lg bg-white p-6 shadow-md dark:bg-zinc-800">
            <div className="mb-4 text-4xl">💬</div>
            <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-white">
              Real-time Chat
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              Instant messaging with lightning-fast delivery
            </p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-md dark:bg-zinc-800">
            <div className="mb-4 text-4xl">🔒</div>
            <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-white">
              Secure
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              End-to-end encryption for your privacy
            </p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-md dark:bg-zinc-800">
            <div className="mb-4 text-4xl">🚀</div>
            <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-white">
              Fast
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              Optimized for the best performance
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
