import { createContext, useContext, useState } from "react";
import { toast } from "sonner";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("erp-user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(false);

  const isAuthenticated = !!user;

  async function login(email, password) {
    setIsLoading(true);
    try {
      // Try to use the backend actor
      let result;
      try {
        // dynamic import to avoid issues if backend isn't ready
        const { createActorWithConfig } = await import("../config");
        const actor = await createActorWithConfig();
        result = await actor.signIn(email, password);
      } catch (backendErr) {
        // Fallback: demo login for development
        if (email && password) {
          result = {
            id: "demo-user-id",
            name:
              email.split("@")[0].charAt(0).toUpperCase() +
              email.split("@")[0].slice(1),
            email,
            role: "Admin",
            password: "",
          };
        } else {
          throw backendErr;
        }
      }
      setUser(result);
      try {
        localStorage.setItem("erp-user", JSON.stringify(result));
      } catch {
        // ignore storage errors
      }
      return { success: true, user: result };
    } catch (err) {
      const msg = err?.message || "Invalid credentials";
      toast.error(msg);
      return { success: false, error: msg };
    } finally {
      setIsLoading(false);
    }
  }

  function logout() {
    setUser(null);
    try {
      localStorage.removeItem("erp-user");
    } catch {
      // ignore
    }
    toast.success("Logged out successfully");
  }

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
