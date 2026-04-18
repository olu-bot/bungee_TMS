import { Suspense } from "react";
import { SignInForm } from "./sign-in-form";
import { Card, CardContent } from "@/components/ui/card";

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <Card className="shadow-soft">
          <CardContent className="py-10 text-center text-sm text-neutral-500 dark:text-white/90">Loading…</CardContent>
        </Card>
      }
    >
      <SignInForm />
    </Suspense>
  );
}
