"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, CardBody, Input } from "@/components/ui";

type AuthFormProps = {
  mode: "login" | "signup";
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const isSignup = mode === "signup";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const user = {
      name: String(formData.get("name") || "Student"),
      email: String(formData.get("email") || ""),
      signedInAt: new Date().toISOString(),
    };

    window.localStorage.setItem("college-discovery:user", JSON.stringify(user));
    window.setTimeout(() => router.push("/saved"), 350);
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <Card variant="elevated">
        <CardBody>
          <h1 className="text-2xl font-bold text-gray-950">{isSignup ? "Create account" : "Login"}</h1>
          <p className="mt-2 text-sm text-gray-600">
            {isSignup
              ? "Create a student profile to keep saved colleges available during your session."
              : "Login to continue reviewing your saved colleges."}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isSignup && <Input label="Name" name="name" type="text" required placeholder="Your name" />}
            <Input label="Email" name="email" type="email" required placeholder="student@example.com" />
            <Input label="Password" name="password" type="password" required placeholder="Minimum 8 characters" />
            <Button type="submit" className="w-full" isLoading={isLoading}>
              {isSignup ? "Create account" : "Login"}
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-gray-600">
            {isSignup ? "Already have an account?" : "New here?"}{" "}
            <Link href={isSignup ? "/auth/login" : "/auth/signup"} className="font-semibold text-blue-700">
              {isSignup ? "Login" : "Create account"}
            </Link>
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
