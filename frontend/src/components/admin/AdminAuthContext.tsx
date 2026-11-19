"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { API_BASE_URL } from "@/services/api/httpClient";

const CONTACTS_API = `${API_BASE_URL}/api/v1/admin/contacts`;
const AUTH_STORAGE_KEY = "megatech-admin-authorization";

type AdminAuthContextValue = {
  authorization: string | null;
  ready: boolean;
  signIn: (username: string, password: string) => Promise<string | null>;
  signOut: () => void;
};

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

function encodeBasicCredentials(username: string, password: string) {
  const bytes = new TextEncoder().encode(`${username}:${password}`);
  let binary = "";
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return `Basic ${window.btoa(binary)}`;
}

async function getErrorMessage(response: Response) {
  try {
    const body = (await response.json()) as { message?: string };
    if (body.message) return body.message;
  } catch {
    // Fall through to a short status-specific message.
  }
  if (response.status === 401) return "Tài khoản hoặc mật khẩu chưa chính xác.";
  if (response.status === 503) return "Backend chưa được cấu hình tài khoản quản trị.";
  return "Không thể xác thực với máy chủ.";
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [authorization, setAuthorization] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setAuthorization(window.localStorage.getItem(AUTH_STORAGE_KEY));
    } catch {
      // Keep the session for this page view if browser storage is disabled.
    } finally {
      setReady(true);
    }
  }, []);

  const signIn = useCallback(async (username: string, password: string) => {
    const credentials = encodeBasicCredentials(username.trim(), password);
    try {
      const response = await fetch(CONTACTS_API, {
        headers: { Authorization: credentials },
        cache: "no-store",
      });
      if (!response.ok) return await getErrorMessage(response);
      setAuthorization(credentials);
      try {
        window.localStorage.setItem(AUTH_STORAGE_KEY, credentials);
      } catch {
        // The current session remains available even if persistent storage is disabled.
      }
      return null;
    } catch {
      return "Không thể kết nối backend. Hãy kiểm tra máy chủ rồi thử lại.";
    }
  }, []);

  const signOut = useCallback(() => {
    setAuthorization(null);
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Clear the in-memory session even if browser storage is unavailable.
    }
  }, []);

  const value = useMemo(
    () => ({ authorization, ready, signIn, signOut }),
    [authorization, ready, signIn, signOut],
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const value = useContext(AdminAuthContext);
  if (!value) throw new Error("useAdminAuth phải được dùng trong AdminAuthProvider.");
  return value;
}
