"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { loadUsername, saveUsername, validateUsername } from "@/lib/storage/username";

interface UserContextValue {
  username: string;
  hydrated: boolean;
  save: (value: string) => { ok: boolean; error?: string };
  clear: () => void;
}

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [username, setUsername] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setUsername(loadUsername());
    setHydrated(true);
  }, []);

  const save = useCallback((value: string) => {
    const result = validateUsername(value);
    if (!result.ok) return { ok: false, error: result.error };
    if (!saveUsername(result.value)) {
      return { ok: false, error: "Brauzer xotirasiga saqlab bo‘lmadi." };
    }
    setUsername(result.value);
    return { ok: true };
  }, []);

  const clear = useCallback(() => {
    setUsername("");
    try {
      window.localStorage.removeItem("chessmaster.username");
    } catch {
      // Brauzer xotirasi mavjud bo‘lmasa ham UI ishlashda davom etadi.
    }
  }, []);

  const value = useMemo(
    () => ({ username, hydrated, save, clear }),
    [clear, hydrated, save, username],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser(): UserContextValue {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser UserProvider ichida ishlatilishi kerak.");
  return context;
}