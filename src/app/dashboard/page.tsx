"use client";
import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { SessionCard } from "@/features/sessions/SessionCard";
import { Button } from "@/components/ui/button";
import axios from "axios";

import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { sessions, setSessions, accessToken } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    // PROTECT CLIENT ROUTE
    if (!accessToken) {
      router.push("/");
      return;
    }
    fetchSessions();
  }, [accessToken]);

  const fetchSessions = async () => {
    try {
      const res = await axios.get("/api/sessions", {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      setSessions(res.data);
    } catch (err) {
      // If 401, token is actually expired, log out user
      if (axios.isAxiosError(err) && err.response?.status === 401) {
         // You should call a refresh token logic here or logout
         router.push("/");
      }
    }
  };

  const handleRevoke = async (id: string) => {
    await axios.delete(`/api/sessions/${id}`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    fetchSessions(); // Refresh list
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <header className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Digital Identity</h1>
          <p className="text-muted-foreground">Manage your active sessions and security settings.</p>
        </div>
        <Button variant="outline" onClick={() => handleRevoke('revoke-all')}>Revoke All Other Sessions</Button>
      </header>

      <div className="grid gap-4">
        <h3 className="text-lg font-medium">Active Sessions</h3>
        {sessions.map((s) => (
          <SessionCard
            key={s.id}
            session={s}
            isCurrent={s.isCurrent} // Passed from backend logic
            onRevoke={handleRevoke}
          />
        ))}
      </div>
    </div>
  );
}