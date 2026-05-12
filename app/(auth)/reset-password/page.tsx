'use client';

import { useEffect, useState, FormEvent } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Input, InputLogin } from '@/components/forms/inputs';
import { Lock, ShieldCheck, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from "@/hooks";
import Link from 'next/link';

export default function ResetPasswordPage() {
  const { updateUser } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const handleSession = async () => {
      const code = searchParams.get('code');
      if(!code) router.replace('/login');
      const errorDescription = searchParams.get('error_description');

      if (errorDescription) {
        setErrors({ form: errorDescription });
        setIsVerifying(false);
        return;
      }
      setIsVerifying(false);
    };

    handleSession();
  }, [searchParams]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (formData.password.length < 6) {
      setErrors({ password: "Password must be at least 6 characters long." });
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: "Passwords do not match." });
      return;
    }

    setIsLoading(true);
    try {
      await updateUser({ password: formData.password });
      setIsSuccess(true);
      setTimeout(() => router.replace('/login'), 3000);
    } catch (err: any) {
      setErrors({ form: err.message || "Error updating password." });
    } finally {
      setIsLoading(false);
    }
  };

  // Loading screen while verifying token
  if (isVerifying) {
    return (
      <div className="w-full max-w-[400px] bg-zinc-900/70 backdrop-blur-xl border border-white/10 rounded-2xl p-12 text-center">
        <Loader2 className="w-10 h-10 animate-spin text-orange-500 mx-auto mb-4" />
        <p className="text-zinc-400">Verifying security...</p>
      </div>
    );
  }

  // Error screen (Expired or invalid link)
  if (errors.form && !isSuccess && formData.password === '') {
    return (
      <div className="w-full max-w-[400px] bg-zinc-900/70 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center space-y-6">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-white">Access Denied</h2>
          <p className="text-zinc-400 text-sm">{errors.form}</p>
        </div>
        <Link href="/forgot-password" 
          className="block w-full py-3 bg-orange-600 hover:bg-orange-500 text-white rounded-xl transition-all font-medium"
        >
          Request new link
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[400px] bg-zinc-900/70 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden relative">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50" />
      
      <div className="p-8">
        {isSuccess ? (
          <div className="text-center space-y-4 py-4">
            <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
            <h2 className="text-2xl font-bold text-white">Password updated</h2>
            <p className="text-zinc-400 text-sm">Your security has been updated. Redirecting to login...</p>
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white">New Password</h2>
              <p className="text-zinc-400 text-sm">Set your new access credentials.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {errors.form && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-lg text-xs text-center">
                  {errors.form}
                </div>
              )}
              
              <InputLogin
                label="New Password" 
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                error={errors.password}
                icon={<Lock className="w-4 h-4" />}
              />
              
              <InputLogin
                label="Confirm Password" 
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                error={errors.confirmPassword}
                icon={<ShieldCheck className="w-4 h-4" />}
              />

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-semibold py-3 rounded-xl shadow-lg disabled:opacity-50 transition-all mt-2"
              >
                {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : <span>Update password</span>}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}