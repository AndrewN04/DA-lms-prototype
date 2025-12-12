"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-8 max-w-md"
      >
        {/* Dynamic Active Logo */}
        <div className="flex items-center justify-center gap-3">
          <div className="relative flex items-center">
            <div className="w-10 h-10 rounded-full bg-[#E53E3E]" />
            <div className="w-10 h-10 rounded-full bg-[#FC8181] -ml-4" />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            Dynamic Active
          </span>
        </div>

        {/* Tagline */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Learning Management System
          </h1>
          <p className="text-muted-foreground">
            Built for teachers, personalized for every student.
          </p>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Button
            variant="outline"
            size="lg"
            className="rounded-full px-8"
            asChild
          >
            <Link href="/login">Log In</Link>
          </Button>
          <Button size="lg" className="rounded-full px-8" asChild>
            <Link href="/login">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
