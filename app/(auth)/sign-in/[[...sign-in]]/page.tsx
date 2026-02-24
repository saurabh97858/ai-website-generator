// app/sign-in/page.tsx
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      {/* ✅ Corrected redirect path */}
      <SignIn afterSignInUrl="/workspaces" />
    </div>
  );
}
