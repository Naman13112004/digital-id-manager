"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { LoginForm } from "@/features/auth/LoginForm";
import { RegisterForm } from "@/features/auth/RegisterForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldCheck, Lock, Fingerprint } from "lucide-react";

export default function Home() {
  const { accessToken } = useAuthStore();
  const router = useRouter();

  // Redirect if already logged in
  useEffect(() => {
    if (accessToken) {
      router.push("/dashboard");
    }
  }, [accessToken, router]);

  return (
    <div className="flex min-h-screen">
      {/* Left Side: Branding & Philosophy */}
      <div className="hidden lg:flex flex-col justify-center w-1/2 bg-slate-900 p-12 text-white">
        <div className="max-w-md">
          <div className="flex items-center gap-2 mb-8">
            <ShieldCheck className="w-10 h-10 text-emerald-400" />
            <h1 className="text-3xl font-bold tracking-tight">GuardID</h1>
          </div>
          <h2 className="text-5xl font-extrabold mb-6 leading-tight">
            Take back control of your <span className="text-emerald-400">Digital Identity.</span>
          </h2>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <Lock className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <p className="font-semibold text-lg">Session Transparency</p>
                <p className="text-slate-400">See every device, browser, and IP address that accesses your account in real-time.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <Fingerprint className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <p className="font-semibold text-lg">Instant Revocation</p>
                <p className="text-slate-400">Suspect a breach? Kill specific sessions or wipe everything except your current device instantly.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Right Side: Auth Forms */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 p-8 bg-background">
        <div className="w-full max-w-100">
          <div className="lg:hidden flex items-center gap-2 mb-12">
            <ShieldCheck className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold">GuardID</h1>
          </div>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="login">Sign In</TabsTrigger>
              <TabsTrigger value="register">Create Account</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="space-y-4">
              <div className="mb-4">
                <h3 className="text-2xl font-semibold">Welcome back</h3>
                <p className="text-sm text-muted-foreground">Enter your credentials to manage your identity.</p>
              </div>
              <LoginForm />
            </TabsContent>

            <TabsContent value="register" className="space-y-4">
              <div className="mb-4">
                <h3 className="text-2xl font-semibold">Get Started</h3>
                <p className="text-sm text-muted-foreground">Create a secure account to begin monitoring your sessions.</p>
              </div>
              <RegisterForm />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}