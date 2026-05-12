import { supabase } from '@/config/supabase-client';
import { UserAttributes } from '@supabase/supabase-js';
import { toast } from 'sonner';

const ORIGIN = process.env.NEXT_PUBLIC_APP_URL!;

export const AuthRepository = {
    
    async signUpUser({ email, password }: { email: string, password: string }) {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
        });
        
        if (error) {
            throw new Error(error.message);
        }
        return data;
    },

    async signInUser({ email, password }: { email: string, password: string }) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        
        if (error) {
            throw new Error(error.message);
        }
        return data;
    },
    
    async signInWithGoogle() {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${ORIGIN}/callback`, 
            },
        });

        if (error) {
            throw new Error(error.message);
        }
        return { data };
    },

    async signInWithWeb3() {
        if (typeof window === 'undefined' || !(window as any).solana) {
            toast.error("No Solana wallet found. Please install a compatible wallet extension like Phantom, Solflare, or MetaMask.");
            return;
        }

        const { data, error } = await supabase.auth.signInWithWeb3({
            chain: 'solana',
            statement: 'Sign in to confirm ownership and access the application.',
        });

        if (error) throw new Error(error.message);
        return data;
    },

    async resetPassword(email: string){
        const { data, error } = await supabase.auth.resetPasswordForEmail(email,{
          redirectTo: `${ORIGIN}/reset-password`,
        })

        if (error) {
            throw new Error(error.message);
        }
        return data;
    },

    async updateUser(attributes: UserAttributes) {
        const { data, error } = await supabase.auth.updateUser(attributes);

        if (error) throw new Error(error.message);
        return data;
    },

    async signOut() {
        const { error } = await supabase.auth.signOut();
        if (error) throw new Error(error.message);
    }
};