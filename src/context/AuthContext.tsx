import React, { createContext, useContext, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";

interface AuthContextType {
  isAuthenticated: boolean;
  authAvailable: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { toast } = useToast();

  useEffect(() => {
    localStorage.removeItem("auth_token");
  }, []);

  const login = async (): Promise<boolean> => {
    toast({
      title: "Sign-in unavailable",
      description: "This demo has no identity provider. Screens stay available without a login.",
      variant: "destructive",
    });
    return false;
  };

  const logout = () => {
    localStorage.removeItem("auth_token");
    toast({
      title: "No active session",
      description: "There is no authenticated session to end.",
    });
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated: false, authAvailable: false, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
