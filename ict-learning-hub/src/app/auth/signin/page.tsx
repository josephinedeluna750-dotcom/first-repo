"use client";
import { signIn } from "next-auth/react";

export default function SignInPage() {
  return (
    <div className="max-w-md mx-auto space-y-4">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <p className="text-sm text-foreground/70">
        Use your school Google account to continue.
      </p>
      <button
        onClick={() => signIn("google")}
        className="rounded-md bg-foreground text-background px-4 py-2"
      >
        Continue with Google
      </button>
    </div>
  );
}
