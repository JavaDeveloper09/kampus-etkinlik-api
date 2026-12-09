import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "../types/user";
import * as authService from "../api/auth-service";
import { TOKEN_KEY, getStatus } from "../api/client";

interface AuthContextValue {
  user: User | null;
  loading: boolean; // açılışta token kontrol ediliyor mu?
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Token varsa kontrol bitene kadar loading true; yoksa beklenecek bir şey yok
  const [loading, setLoading] = useState(
    () => localStorage.getItem(TOKEN_KEY) !== null,
  );

  // Sayfa açılınca/yenilenince: token varsa /auth/me ile kullanıcıyı geri yükle
  useEffect(() => {
    if (localStorage.getItem(TOKEN_KEY) === null) return;

    async function restore() {
      try {
        const current = await authService.getCurrentUser();
        setUser(current);
      } catch (err) {
        // 401: token geçersiz ya da süresi dolmuş → sil
        if (getStatus(err) === 401) {
          localStorage.removeItem(TOKEN_KEY);
        }
      } finally {
        setLoading(false);
      }
    }

    restore();
  }, []);

  async function login(email: string, password: string) {
    const result = await authService.login(email, password);
    localStorage.setItem(TOKEN_KEY, result.token);
    setUser(result.user);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (value === null) throw new Error("AuthProvider yok");
  return value;
}