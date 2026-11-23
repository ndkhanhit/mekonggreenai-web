"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { API_BASE_URL } from "@/services/api/httpClient";

const AUTH_API = `${API_BASE_URL}/api/v1/admin/auth`;
const SESSION_STORAGE_KEY = "mekonggreen-admin-session";
const LEGACY_AUTH_STORAGE_KEY = "megatech-admin-authorization";

type AdminAuthContextValue = {
  authorization: string | null;
  username: string | null;
  role: AdminRole | null;
  ready: boolean;
  signIn: (username: string, password: string) => Promise<string | null>;
  signOut: () => void;
};

type AdminRole = "ADMIN" | "EMPLOYEE";
type StoredSession = { token: string; username: string; role: AdminRole };
type LoginResponse = { token: string; tokenType: string; username: string; role: AdminRole };

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

function readStoredSession(): StoredSession | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!stored) return null;
    const session = JSON.parse(stored) as Partial<StoredSession>;
    if (typeof session.token === "string" && session.token && typeof session.username === "string"
      && (session.role === "ADMIN" || session.role === "EMPLOYEE")) {
      return { token: session.token, username: session.username, role: session.role };
    }
  } catch {
    // Browser storage can be unavailable or contain an outdated value.
  }
  return null;
}

async function getErrorMessage(response: Response) {
  try {
    const body = (await response.json()) as { message?: string };
    if (body.message) return body.message;
  } catch {
    // Fall through to a short status-specific message.
  }
  if (response.status === 401) return "Tài khoản hoặc mật khẩu chưa chính xác.";
  if (response.status === 503) return "Chưa tạo tài khoản quản trị đầu tiên. Hãy cấu hình tài khoản khởi tạo ở backend.";
  return "Không thể xác thực với máy chủ.";
}

function toAuthorization(token: string) {
  return `Bearer ${token}`;
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  // Keep server HTML and the first browser render identical. Read localStorage only after hydration.
  const [session, setSession] = useState<StoredSession | null>(null);
  const [ready, setReady] = useState(false);
  const authorization = session ? toAuthorization(session.token) : null;
  const username = session?.username ?? null;
  const role = session?.role ?? null;

  useEffect(() => {
    const storedSession = readStoredSession();
    try {
      window.localStorage.removeItem(LEGACY_AUTH_STORAGE_KEY);
      if (window.localStorage.getItem(SESSION_STORAGE_KEY) && !storedSession) {
        window.localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      // Keep the session for this page view if browser storage is disabled.
    } finally {
      setSession(storedSession);
      setReady(true);
    }
  }, []);

  const signIn = useCallback(async (loginUsername: string, password: string) => {
    try {
      const response = await fetch(`${AUTH_API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: loginUsername.trim(), password }),
        cache: "no-store",
      });
      if (!response.ok) return await getErrorMessage(response);

      const result = (await response.json()) as LoginResponse;
      if (!result.token || !result.username || typeof result.tokenType !== "string" || result.tokenType.toLowerCase() !== "bearer"
        || (result.role !== "ADMIN" && result.role !== "EMPLOYEE")) {
        return "Máy chủ trả về thông tin phiên đăng nhập không hợp lệ.";
      }

      const session: StoredSession = { token: result.token, username: result.username, role: result.role };
      setSession(session);
      try {
        window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
      } catch {
        // The current session remains available even if persistent storage is disabled.
      }
      return null;
    } catch {
      return "Không thể kết nối backend. Hãy kiểm tra máy chủ rồi thử lại.";
    }
  }, []);

  const signOut = useCallback(() => {
    const currentAuthorization = authorization;
    setSession(null);
    try {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
      window.localStorage.removeItem(LEGACY_AUTH_STORAGE_KEY);
    } catch {
      // Clear the in-memory session even if browser storage is unavailable.
    }
    if (currentAuthorization) {
      void fetch(`${AUTH_API}/logout`, { method: "POST", headers: { Authorization: currentAuthorization } }).catch(() => undefined);
    }
  }, [authorization]);

  const value = useMemo(
    () => ({ authorization, username, role, ready, signIn, signOut }),
    [authorization, username, role, ready, signIn, signOut],
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const value = useContext(AdminAuthContext);
  if (!value) throw new Error("useAdminAuth phải được dùng trong AdminAuthProvider.");
  return value;
}
