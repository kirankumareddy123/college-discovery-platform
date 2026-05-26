import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Sign Up | College Finder",
  description: "Create an account to save colleges and comparisons.",
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
