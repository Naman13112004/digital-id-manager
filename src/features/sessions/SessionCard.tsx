// src/features/sessions/SessionCard.tsx
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Laptop, Smartphone, Globe, ShieldCheck } from "lucide-react";

export const SessionCard = ({ session, isCurrent, onRevoke }: any) => {
  return (
    <Card className={`border-l-4 ${isCurrent ? "border-l-emerald-500" : "border-l-slate-300"}`}>
      <CardContent className="flex items-center justify-between p-6">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full">
            {session.os?.includes("iOS") || session.os?.includes("Android") ? 
              <Smartphone className="w-5 h-5" /> : <Laptop className="w-5 h-5" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-semibold text-sm">{session.browser || "Unknown Browser"} on {session.os || "Unknown OS"}</p>
              {isCurrent && <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">Current Device</Badge>}
            </div>
            <p className="text-xs text-muted-foreground">{session.ipAddress} • Last active {new Date(session.lastActivity).toLocaleString()}</p>
          </div>
        </div>
        
        {!isCurrent && (
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => onRevoke(session.id)}
          >
            Revoke access
          </Button>
        )}
      </CardContent>
    </Card>
  );
};