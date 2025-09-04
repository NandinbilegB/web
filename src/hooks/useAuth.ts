"use client";
import { useEffect, useState } from "react";

export type SessionUser = {
  _id: string;
  role: "tourist" | "company" | "admin";
  email: string;
  name?: string;
} | null;

export function useAuth() {
  const [user, setUser] = useState<SessionUser>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        const data = await res.json();
        setUser(data.user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  return { user, loading };
}
