'use client';

import React, { useState, FormEvent } from 'react';
import { Input, InputLogin } from '@/components/forms/inputs';
import { SocialAuth } from '@/components/auth';
import { Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from "@/hooks";
import Link from 'next/link';

export default function LoginPage() {
  const { signIn } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    setErrors({});
    
    // Basic validation
    const newErrors: Record<string, string> = {};
    if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.password) {
      newErrors.password = "Password is required.";
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    try {
      await signIn(formData.email, formData.password);
    } catch (err: any) {
      setErrors({ 
        form: err.message || "Invalid email or password. Please try again." 
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Brand Header */}
      <div className="text-center space-y-1 mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">Welcome back</h1>
        <p className="text-zinc-400 text-sm">Sign in to your Action Protocol account.</p>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-[400px] bg-zinc-900/70 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-6 sm:p-8 space-y-6 relative">
          {/* Top Subtle Glow */}
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50" />
          
          {/* Social Auth */}
          <SocialAuth />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-zinc-800" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-zinc-900/50 px-2 text-zinc-500">Or continue with email</span>
            </div>
          </div>

          {/* Form Error */}
          {errors.form && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg text-sm">
              {errors.form}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputLogin
              label="Email" 
              name="email"
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              icon={<Mail className="w-4 h-4" />}
            />
            
            <InputLogin
              label="Password" 
              name="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              icon={<Lock className="w-4 h-4" />}
            />

            <div className="text-right">
              <Link 
                href="/forgot-password" 
                className="text-sm text-zinc-400 hover:text-orange-400 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 focus:outline-none focus:ring-2 focus:ring-orange-500/20 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

        </div>
        
        {/* Footer Link */}
        <div className="bg-zinc-900/50 border-t border-white/5 p-4 text-center">
          <p className="text-sm text-zinc-400">
            Don't have an account?{' '}
            <Link href="/sign-up" className="text-orange-400 hover:text-orange-300 font-medium transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}