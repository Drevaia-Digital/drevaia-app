import { supabase } from '@/lib/supabase';
import type { Profile } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';
import { RESET_PATH } from '@/lib/recovery';

export interface AuthError {
  message: string;
  status?: number;
}

export interface SignUpData {
  email: string;
  password: string;
  fullName?: string;
  language?: string;
}

export interface SignInData {
  email: string;
  password: string;
}

class AuthService {
  async signUp({ email, password, fullName, language = 'es' }: SignUpData) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: {
          full_name: fullName,
          language,
        },
      },
    });

    if (error) throw error;

    // El perfil se crea en ensureProfile cuando ya hay sesión: la base de datos (RLS) no
    // permite crearlo antes de confirmar el correo.
    return data;
  }

  async signIn({ email, password }: SignInData) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return data;
  }

  async signInWithGoogle() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) throw error;
    return data;
  }

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  }

  async getUser() {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  }

  async resetPassword(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}${RESET_PATH}`,
    });
    if (error) throw error;
  }

  async updatePassword(newPassword: string) {
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    if (error) throw error;
  }

  async updateProfile(userId: string, updates: Partial<Profile>) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async getProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error) throw error;

  return data;
}

  /** Devuelve el perfil y, si es el primer acceso, lo crea. */
  async ensureProfile(user: User): Promise<Profile | null> {
    const existing = await this.getProfile(user.id);
    if (existing || !user.email) return existing;

    const meta = user.user_metadata ?? {};
    const { error } = await supabase.from('profiles').insert({
      id: user.id,
      email: user.email,
      full_name: meta.full_name ?? meta.name ?? null,
      language: meta.language ?? localStorage.getItem('language') ?? 'es',
    });

    // 23505: ya se creó a la vez desde otra consulta o pestaña
    if (error && error.code !== '23505') throw error;
    return this.getProfile(user.id);
  }

  onAuthStateChange(callback: (event: string, session: any) => void) {
    return supabase.auth.onAuthStateChange(callback);
  }
}

export const authService = new AuthService();
export default authService;
