import { useEffect, useState } from 'react';
import { supabase } from '@/src/services/supabase';

export interface UserProfile {
  id: string;
  email: string | null;
  wallet_address?: string;
  xp: number;
  level: number;
  streak: number;
  completed_lessons: string[];
  unlocked_modules: string[];
  last_bonus_claim?: any;
  created_at?: any;
}

export function useUser() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async (uid: string, email: string | undefined) => {
    try {
      // Try to fetch existing user profile
      const { data: existingUser, error: fetchError } = await supabase
        .from('users')
        .select('*')
        .eq('id', uid)
        .single();

      if (existingUser) {
        // User profile exists
        const data = existingUser as UserProfile;
        // ensure unlocked_modules is at least initialized
        if (!data.unlocked_modules) {
          data.unlocked_modules = ['intro-to-web3'];
        }
        setUser(data);
      } else {
        // User profile doesn't exist, create one
        const newUserProfile = {
          id: uid,
          email: email || '',
          xp: 0,
          level: 1,
          streak: 1,
          completed_lessons: [],
          unlocked_modules: ['intro-to-web3', 'wallets-101', 'private-keys-security'],
          created_at: new Date().toISOString(),
        };

        const { data: createdUser, error: createError } = await supabase
          .from('users')
          .insert([newUserProfile])
          .select()
          .single();

        if (createError) {
          console.error('Error creating user profile:', createError);
          setUser(null);
        } else {
          setUser(createdUser as UserProfile);
        }
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchProfile(session.user.id, session.user.email);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          await fetchProfile(session.user.id, session.user.email);
        } else {
          setUser(null);
          setLoading(false);
        }
      }
    );

    return () => subscription?.unsubscribe();
  }, []);

  const refreshProfile = async () => {
    const { data: { user: authUser } } = await supabase.auth.getUser();
    if (authUser) {
      await fetchProfile(authUser.id, authUser.email);
    }
  };

  return { user, setUser, loading, refreshProfile };
}
