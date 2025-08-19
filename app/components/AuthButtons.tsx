// components/AuthButtons.tsx
"use client";

import { signIn, signOut } from "@/auth";

export default function AuthButtons({ session }: { session: any }) {
  return session?.user ? (
    <button
      onClick={() => signOut({ redirectTo: "/" })}
      className="text-black hover:text-blue-500"
    >
      Log out
    </button>
  ) : (
    <button
         
      onClick={() => 
        {
          console.log("clicked signin");
          signIn("google", { callbackUrl: "/" })}}
      className="text-black hover:text-blue-500"
    >
      Sign in
    </button>
  );
}
