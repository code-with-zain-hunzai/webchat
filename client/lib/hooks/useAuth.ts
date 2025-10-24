import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AuthService } from '../services/auth.service';
import { useAuthStore } from '../store/auth.store';
import type {
  LoginCredentials,
  RegisterCredentials,
} from '../types/auth.types';
import { useRouter } from 'next/navigation';

export const useAuth = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { setUser, clearUser, user, isAuthenticated } = useAuthStore();

  // Get current user query
  const { data: currentUser, isLoading } = useQuery({
    queryKey: ['currentUser'],
    queryFn: AuthService.getCurrentUser,
    enabled: isAuthenticated,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => AuthService.login(credentials),
    onSuccess: (data) => {
      setUser(data.user);
      queryClient.setQueryData(['currentUser'], data.user);
      router.push('/chat');
    },
    onError: (error) => {
      // Error is already handled by AuthService with toast notifications
      // The mutation will automatically reset its pending state
    },
  });

  // Register mutation
  const registerMutation = useMutation({
    mutationFn: (credentials: RegisterCredentials) =>
      AuthService.register(credentials),
    onSuccess: (data) => {
      setUser(data.user);
      queryClient.setQueryData(['currentUser'], data.user);
      router.push('/chat');
    },
    onError: (error) => {
      // Error is already handled by AuthService with toast notifications
      // The mutation will automatically reset its pending state
    },
  });

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: AuthService.logout,
    onSuccess: () => {
      clearUser();
      queryClient.clear();
      router.push('/login');
    },
  });

  return {
    user: currentUser || user,
    isAuthenticated,
    isLoading,
    login: loginMutation.mutate,
    loginAsync: loginMutation.mutateAsync,
    isLoginPending: loginMutation.isPending,
    loginError: loginMutation.error,
    register: registerMutation.mutate,
    registerAsync: registerMutation.mutateAsync,
    isRegisterPending: registerMutation.isPending,
    registerError: registerMutation.error,
    logout: logoutMutation.mutate,
    isLogoutPending: logoutMutation.isPending,
  };
};

