"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

export type UserRole = "teacher" | "student";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: Record<UserRole, User> = {
  teacher: {
    id: "teacher-1",
    name: "Ms. Sarah Johnson",
    email: "sarah.johnson@school.edu",
    role: "teacher",
    avatar: undefined,
  },
  student: {
    id: "student-1",
    name: "Alex Chen",
    email: "alex.chen@school.edu",
    role: "student",
    avatar: undefined,
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(
    async (email: string, password: string, role: UserRole) => {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Mock login - just set the user based on role
      const mockUser = mockUsers[role];
      setUser({
        ...mockUser,
        email: email || mockUser.email,
      });
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
