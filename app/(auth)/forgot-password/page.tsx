'use client';

import React, { useState, FormEvent } from 'react';
import { Input, InputLogin } from '@/components/forms/inputs';
import { Mail, ArrowRight, Loader2, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useAuth } from "@/hooks";
import Link from 'next/link';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    // Validation
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setErrors({ email: "Please enter a valid email address." });
      return;
    }

    setIsLoading(true);

    try {
      await resetPassword(email);
      setIsSubmitted(true);
    } catch (err: any) {
      setErrors({ 
        form: err.message || "Something went wrong. Please try again later." 
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="w-full max-w-[400px] bg-zinc-900/70 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-8 text-center space-y-6">
        <div className="flex justify-center">
          <div className="p-3 bg-orange-500/10 rounded-full">
            <CheckCircle2 className="w-12 h-12 text-orange-500" />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Check your email</h2>
          <p className="text-zinc-400 text-sm">
            We've sent a password reset link to <span className="text-white font-medium">{email}</span>.
          </p>
        </div>
        <Link 
          href="/login" 
          className="inline-flex items-center space-x-2 text-orange-400 hover:text-orange-300 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to login</span>
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Brand Header */}
      <div className="text-center space-y-1 mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">Reset Password</h1>
        <p className="text-zinc-400 text-sm">Enter your email to receive a recovery link.</p>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-[400px] bg-zinc-900/70 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-6 sm:p-8 space-y-6 relative">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50" />
          
          {/* Form Error */}
          {errors.form && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg text-sm">
              {errors.form}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputLogin
              label="Email Address" 
              name="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              icon={<Mail className="w-4 h-4" />}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 focus:outline-none focus:ring-2 focus:ring-orange-500/20 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending link...</span>
                </>
              ) : (
                <>
                  <span>Send Reset Link</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="text-center">
            <Link 
              href="/login" 
              className="inline-flex items-center space-x-2 text-sm text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to login</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}