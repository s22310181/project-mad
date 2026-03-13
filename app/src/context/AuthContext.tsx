import React, { createContext, ReactNode, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import convex from "../../../constants/convex";

type User = {
  _id: string;
  username: string;
  password: string;
  status: number;
  name: string;
};

type LoginResult = "success" | "invalid_credentials" | "blocked_status";

type AuthContextType = {
  user: User | null;
  login: (username: string, password: string) => Promise<LoginResult>;
  register: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const registerMutation = useMutation(api.auth.register);

  const register = async (username: string, password: string) => {
    try {
      const result = await registerMutation({ username, password, name: "New User" });
      return result;
    } catch (error) {
      console.error("Register error:", error);
      return false;
    }
  };

  const login = async (username: string, password: string): Promise<LoginResult> => {
    try {
      const result = await convex.query(api.auth.login, { username, password });
      if (result === "invalid_credentials" || result === "blocked_status") {
        return result;
      }
      if (result) {
        setUser(result as User);
        return "success";
      }
      return "invalid_credentials";
    } catch (error) {
      console.error("Login error:", error);
      return "invalid_credentials";
    }
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}