'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginFormData } from '@/lib/schemas/auth.schema';
import { useAuth } from '@/lib/hooks/useAuth';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export function LoginForm() {
  const { login, isLoginPending, loginError } = useAuth();
  const isSubmittingRef = useRef(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormData) => {
    // Prevent multiple submissions
    if (isSubmittingRef.current || isLoginPending) {
      return;
    }
    
    isSubmittingRef.current = true;
    login(data);
  };

  // Reset form when there's an error to re-enable the button
  useEffect(() => {
    if (loginError) {
      // Reset the submission flag when there's an error
      isSubmittingRef.current = false;
      // Small delay to ensure the error state is properly handled
      const timer = setTimeout(() => {
        reset();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [loginError, reset]);

  // Reset submission flag when login is successful (no longer pending)
  useEffect(() => {
    if (!isLoginPending) {
      isSubmittingRef.current = false;
    }
  }, [isLoginPending]);

  return (
    <div className="w-full max-w-md space-y-8 rounded-lg bg-white p-8 shadow-lg dark:bg-zinc-900">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Welcome Back
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Sign in to your account to continue
        </p>
      </div>

      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(onSubmit)(e);
        }} 
        className="mt-8 space-y-6"
      >

        <div className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Email address
            </label>
            <input
              {...register('email')}
              id="email"
              type="email"
              autoComplete="email"
              className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white sm:text-sm"
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Password
            </label>
            <input
              {...register('password')}
              id="password"
              type="password"
              autoComplete="current-password"
              className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white sm:text-sm"
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.password.message}
              </p>
            )}
          </div>
        </div>

        {loginError && (
          <div className="rounded-md bg-red-50 p-4 dark:bg-red-900/20">
            <div className="text-sm text-red-800 dark:text-red-200">
              {loginError.message || 'Login failed. Please try again.'}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoginPending || isSubmittingRef.current}
          className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus:ring-offset-zinc-900"
        >
          {isLoginPending ? 'Signing in...' : 'Sign in'}
        </button>

        <div className="text-center text-sm">
          <span className="text-zinc-600 dark:text-zinc-400">
            Don't have an account?{' '}
          </span>
          <Link
            href="/register"
            className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400"
          >
            Sign up
          </Link>
        </div>
      </form>
    </div>
  );
}

