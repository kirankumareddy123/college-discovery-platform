import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Login | College Finder",
  description: "Login to manage saved colleges and comparisons.",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
