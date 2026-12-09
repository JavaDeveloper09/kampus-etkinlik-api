import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../../context/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
}

// Giriş isteyen sayfaları sarar
function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  // Token kontrolü bitmeden karar verme
  if (loading) return <p>Yükleniyor…</p>;

  // Giriş yoksa giriş sayfasına gönder
  if (!user) return <Navigate to="/login" replace />;

  return <>{children}</>;
}

export default ProtectedRoute;