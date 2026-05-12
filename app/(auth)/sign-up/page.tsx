'use client'

import React, { useState, FormEvent } from 'react';
import { InputLogin } from '@/components/forms/inputs';
import { SocialAuth } from '@/components/auth';
import { Mail, Lock, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from "@/hooks"
import Link from 'next/link';

export default function SignUpPage() {
  const { signUp } = useAuth()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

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

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }
    return newErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      await signUp(formData.email,formData.password)
      setSuccess(true);
    } catch (err) {
      setErrors({ form: "Something went wrong. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-zinc-900/80 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl text-center space-y-6 relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 to-transparent pointer-events-none" />
           
          <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto ring-1 ring-orange-500/30 shadow-[0_0_20px_rgba(249,115,22,0.2)]">
            <CheckCircle2 className="w-8 h-8 text-orange-500" />
          </div>
          <div className="space-y-2 relative z-10">
            <h2 className="text-2xl font-bold text-white tracking-tight">Verify your email</h2>
            <p className="text-zinc-400">
              We've sent a secure verification link to <br/>
              <span className="text-white font-medium">{formData.email}</span>
            </p>
          </div>
          <Link 
              href="/login"
              className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-medium transition-colors border border-white/5 inline-flex items-center justify-center" // Asegurar que las clases de botón se apliquen correctamente a Link
          >
              Go to Login Page
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      
      {/* Brand Header */}
        <div className="text-center space-y-1 mb-8">
            <h1 className="text-3xl font-bold text-white tracking-tight">Create an account</h1>
            <p className="text-zinc-400 text-sm">Join Action Finance, an open economy for everyone.</p>
        </div>

      {/* Main Card */}
      <div className="w-full max-w-[400px] bg-zinc-900/70 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
        
        <div className="p-6 sm:p-8 space-y-6 relative">
          {/* Top Subtle Glow */}
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50" />
          
          {/* Social Auth */}
          <SocialAuth/>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-zinc-800" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-zinc-900/50 px-2 text-zinc-500">Or continue with email</span>
            </div>
          </div>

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
            
            <InputLogin
                label="Confirm Password" 
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                icon={<Lock className="w-4 h-4" />}
            />

            <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 focus:outline-none focus:ring-2 focus:ring-orange-500/20 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
            >
                {isLoading ? (
                <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Creating account...</span>
                </>
                ) : (
                <>
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                </>
                )}
            </button>
          </form>

        </div>
        
        {/* Footer Link */}
        <div className="bg-zinc-900/50 border-t border-white/5 p-4 text-center">
            <p className="text-sm text-zinc-400">
                Already have an account?{' '}
                <Link href="/login" className="text-orange-400 hover:text-orange-300 font-medium transition-colors">
                    Sign in
                </Link>
            </p>
        </div>
      </div>
    </>
  );
}