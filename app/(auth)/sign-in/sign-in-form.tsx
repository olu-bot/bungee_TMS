"use client";

import { useState } from "react";
import Image from "next/image";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function SignInForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/dashboard";
  const [email, setEmail] = useState("admin@bungeeconnect.demo");
  const [password, setPassword] = useState("Demo123!");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });
    setPending(false);
    if (res?.error) {
      setError("Invalid email or password.");
      return;
    }
    if (res?.url) window.location.assign(res.url);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="overflow-hidden shadow-lift ring-1 ring-neutral-900/[0.04]">
        <div className="h-1 w-full bg-gradient-to-r from-brand/0 via-brand to-brand/0" aria-hidden />
        <CardHeader className="space-y-4 pb-2 pt-6">
          <div className="flex justify-center">
            <Image
              src="/logo.png"
              alt="Bungee Supply Chain"
              width={260}
              height={67}
              priority
              className="h-12 w-auto max-w-full object-contain"
            />
          </div>
          <div className="space-y-1">
            <CardTitle className="text-xl tracking-tight">Sign in</CardTitle>
            <CardDescription className="text-slate-300">Secure enterprise access</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pb-6 pt-2">
          <form className="space-y-4" onSubmit={onSubmit}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2"
            >
              <Label htmlFor="email" className="text-slate-200">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border-sky-700/70 bg-sky-950/50 text-slate-100 placeholder:text-slate-500 focus-visible:ring-offset-card-deep dark:focus-visible:ring-offset-card-deep"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2"
            >
              <Label htmlFor="password" className="text-slate-200">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="border-sky-700/70 bg-sky-950/50 text-slate-100 placeholder:text-slate-500 focus-visible:ring-offset-card-deep dark:focus-visible:ring-offset-card-deep"
              />
            </motion.div>
            {error ? (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="text-sm font-bold text-rose-300"
              >
                {error}
              </motion.p>
            ) : null}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
              <Button type="submit" className="w-full" disabled={pending}>
                {pending ? "Signing in…" : "Continue"}
              </Button>
            </motion.div>
            <p className="text-center text-xs font-bold leading-relaxed text-slate-400">
              Run{" "}
              <code className="rounded-md bg-sky-950/80 px-1.5 py-0.5 font-mono text-[11px] text-slate-200 ring-1 ring-white/10">
                npm run db:seed
              </code>{" "}
              for demo users. Password{" "}
              <span className="font-bold text-slate-100">Demo123!</span>
            </p>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
