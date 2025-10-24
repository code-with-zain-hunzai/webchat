'use client';

import { useAuth } from '@/lib/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ChatPage() {
  const { user, isAuthenticated, isLoading, logout, isLogoutPending } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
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

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-zinc-900">
      <header className="border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
              WebChat
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Welcome back, {user.username}!
            </p>
          </div>
          <button
            onClick={() => logout()}
            disabled={isLogoutPending}
            className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLogoutPending ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
            Chat Page
          </h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">
            This is where your chat interface will go.
          </p>
          <div className="mt-8 rounded-lg bg-white p-6 shadow-lg dark:bg-zinc-800">
            <h3 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-white">
              User Info
            </h3>
            <dl className="space-y-2 text-left">
              <div>
                <dt className="font-medium text-zinc-700 dark:text-zinc-300">
                  Username:
                </dt>
                <dd className="text-zinc-600 dark:text-zinc-400">{user.username}</dd>
              </div>
              <div>
                <dt className="font-medium text-zinc-700 dark:text-zinc-300">
                  Email:
                </dt>
                <dd className="text-zinc-600 dark:text-zinc-400">{user.email}</dd>
              </div>
              <div>
                <dt className="font-medium text-zinc-700 dark:text-zinc-300">
                  User ID:
                </dt>
                <dd className="text-zinc-600 dark:text-zinc-400">{user.id}</dd>
              </div>
            </dl>
          </div>
        </div>
      </main>
    </div>
  );
}

