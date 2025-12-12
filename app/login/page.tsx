"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, Users, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, type UserRole } from "@/lib/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("student");
  const [isLoading, setIsLoading] = useState(false);

  // Display password with last character always visible
  const getDisplayPassword = (pwd: string): string => {
    if (pwd.length === 0) return "";
    if (pwd.length === 1) return pwd;
    return "•".repeat(pwd.length - 1) + pwd.slice(-1);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const displayValue = getDisplayPassword(password);

    if (inputValue.length > displayValue.length) {
      // Characters added
      const newChars = inputValue.slice(displayValue.length);
      setPassword(password + newChars);
    } else if (inputValue.length < displayValue.length) {
      // Characters removed
      setPassword(password.slice(0, inputValue.length));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(email, password, role);
      if (role === "teacher") {
        router.push("/teacher");
      } else {
        router.push("/student");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-3 mb-8">
          <div className="relative flex items-center">
            <div className="w-8 h-8 rounded-full bg-[#E53E3E]" />
            <div className="w-8 h-8 rounded-full bg-[#FC8181] -ml-3" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Dynamic Active
          </span>
        </Link>

        <Card className="border-0 shadow-lg">
          <CardHeader className="text-center pb-4">
            <h1 className="text-2xl font-bold">Welcome back</h1>
            <p className="text-muted-foreground text-sm">
              Sign in to your account to continue
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Role Selection */}
              <div className="space-y-2">
                <Label>I am a...</Label>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    type="button"
                    variant={role === "student" ? "default" : "outline"}
                    className="h-20 flex-col gap-2 rounded-xl"
                    onClick={() => setRole("student")}
                  >
                    <GraduationCap className="h-6 w-6" />
                    <span>Student</span>
                  </Button>
                  <Button
                    type="button"
                    variant={role === "teacher" ? "default" : "outline"}
                    className="h-20 flex-col gap-2 rounded-xl"
                    onClick={() => setRole("teacher")}
                  >
                    <Users className="h-6 w-6" />
                    <span>Teacher</span>
                  </Button>
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@school.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="text"
                  placeholder="••••••••"
                  value={getDisplayPassword(password)}
                  onChange={handlePasswordChange}
                  className="h-11"
                  autoComplete="off"
                />
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className="w-full h-11 rounded-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing In...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don&apos;t have an account?{" "}
          <Link
            href="/login"
            className="text-primary hover:underline font-medium"
          >
            Contact your administrator
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
